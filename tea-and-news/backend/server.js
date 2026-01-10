// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import axios from "axios";
import { fileURLToPath } from "url";

dotenv.config({ path: "./.env" });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ================= CONFIG =================
const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes
const PER_SOURCE_LIMIT = 7;

// ================= CACHE =================
// key => `${category}_${country}`
const cache = {};

// ================= FALLBACK =================
const fallbackPath = path.join(__dirname, "fallbackNews.json");
let fallbackData = null;

try {
  fallbackData = JSON.parse(fs.readFileSync(fallbackPath, "utf-8"));
  console.log("✅ Fallback news loaded successfully");
} catch (err) {
  console.error("❌ Failed to load fallbackNews.json", err);
}

// ================= HELPERS =================
const normalizeArticle = (article, sourceKey) => ({
  title: article.title,
  description: article.description || article.content || "",
  image:
    article.image ||
    article.image_url ||
    "https://images.unsplash.com/photo-1522199710521-72d69614c702",
  publishedAt:
    article.publishedAt || article.pubDate || new Date().toISOString(),
  source: {
    name: article.source?.name || article.source_id || sourceKey
  },
  url: article.url || article.link
});

const isQuotaError = (err) => {
  const msg =
    err?.response?.data?.errors ||
    err?.response?.data?.message ||
    err.message;
  return JSON.stringify(msg || "")
    .toLowerCase()
    .includes("limit");
};

// ================= ROUTES =================
app.get("/", (req, res) => {
  res.send("Tea and News backend is running ☕📰");
});

app.get("/api/news", async (req, res) => {
  const category = req.query.category || "technology";
  const country = req.query.country || "us";

  const cacheKey = `${category}_${country}`;

  // ⚡ Serve from cache
  if (
    cache[cacheKey] &&
    Date.now() - cache[cacheKey].timestamp < CACHE_DURATION
  ) {
    console.log("⚡ Serving cached news:", cacheKey);
    return res.json({
      meta: { ...cache[cacheKey].meta, cached: true },
      articles: cache[cacheKey].articles
    });
  }

  console.log(`📰 Fetching news: ${category} | ${country}`);

  let articles = [];
  let providerUsed = null;

  // ================= 1️⃣ GNEWS =================
  if (process.env.GNEWS_API_KEY) {
    try {
      console.log("➡️ Trying GNews");
      const res = await axios.get(
        "https://gnews.io/api/v4/top-headlines",
        {
          params: {
            category,
            lang: "en",
            country,
            max: PER_SOURCE_LIMIT,
            apikey: process.env.GNEWS_API_KEY
          }
        }
      );

      articles = res.data.articles.map((a) =>
        normalizeArticle(a, "gnews")
      );
      providerUsed = "gnews";
    } catch (err) {
      console.warn("⚠️ GNews failed");
      if (!isQuotaError(err)) console.error(err.message);
    }
  }

  // ================= 2️⃣ NEWSDATA =================
  if (!articles.length && process.env.NEWSDATA_API_KEY) {
    try {
      console.log("➡️ Trying NewsData");
      const res = await axios.get(
        "https://newsdata.io/api/1/news",
        {
          params: {
            category,
            language: "en",
            country,
            size: PER_SOURCE_LIMIT,
            apikey: process.env.NEWSDATA_API_KEY
          }
        }
      );

      articles = res.data.results.map((a) =>
        normalizeArticle(a, "newsdata")
      );
      providerUsed = "newsdata";
    } catch (err) {
      console.warn("⚠️ NewsData failed");
      if (!isQuotaError(err)) console.error(err.message);
    }
  }

  // ================= FALLBACK =================
  if (!articles.length) {
    console.error("❌ All APIs failed — serving fallback");
    return res.json({
      meta: {
        category,
        country,
        totalArticles: fallbackData?.articles?.length || 0,
        providerUsed: "fallback",
        cached: false,
        lastUpdated: new Date().toISOString()
      },
      articles: fallbackData?.articles || []
    });
  }

  // ================= CACHE =================
  const meta = {
    category,
    country,
    totalArticles: articles.length,
    providerUsed,
    cached: false,
    lastUpdated: new Date().toISOString()
  };

  cache[cacheKey] = {
    timestamp: Date.now(),
    articles,
    meta
  };

  return res.json({ meta, articles });
});

// ================= START =================
app.listen(PORT, () => {
  console.log(`🚀 BACKEND running at http://localhost:${PORT}`);
});
