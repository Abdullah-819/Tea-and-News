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

// Source priority (higher = more important)
const SOURCE_PRIORITY = {
  gnews: 3,
  newsdata: 2
};

// ================= CACHE =================
const cache = {}; // { category: { timestamp, articles, meta } }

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
  publishedAt: article.publishedAt || article.pubDate || new Date().toISOString(),
  source: {
    name: article.source?.name || article.source_id || sourceKey
  },
  url: article.url || article.link,
  _sourceKey: sourceKey // internal use for ranking
});

// ================= ROUTES =================
app.get("/", (req, res) => {
  res.send("Tea and News backend is running ☕📰");
});

app.get("/api/news", async (req, res) => {
  const category = req.query.category || "technology";

  // 🔹 Serve from cache
  if (
    cache[category] &&
    Date.now() - cache[category].timestamp < CACHE_DURATION
  ) {
    console.log("⚡ Serving cached news:", category);
    return res.json({
      meta: { ...cache[category].meta, cached: true },
      articles: cache[category].articles
    });
  }

  console.log("📰 Fetching fresh news:", category);

  try {
    const requests = [];
    const sourcesUsed = [];

    // ===== GNEWS =====
    if (process.env.GNEWS_API_KEY) {
      sourcesUsed.push("gnews");
      requests.push(
        axios.get("https://gnews.io/api/v4/top-headlines", {
          params: {
            category,
            lang: "en",
            country: "us",
            max: PER_SOURCE_LIMIT,
            apikey: process.env.GNEWS_API_KEY
          },
          headers: { "User-Agent": "TeaAndNews/1.0" }
        })
      );
    }

    // ===== NEWSDATA.IO =====
    if (process.env.NEWSDATA_API_KEY) {
      sourcesUsed.push("newsdata");
      requests.push(
        axios.get("https://newsdata.io/api/1/news", {
          params: {
            category,
            language: "en",
            country: "us",
            size: PER_SOURCE_LIMIT,
            apikey: process.env.NEWSDATA_API_KEY
          }
        })
      );
    }

    const responses = await Promise.allSettled(requests);

    let articles = [];

    responses.forEach((result, index) => {
      if (result.status === "fulfilled") {
        const data = result.value.data;
        const sourceKey = sourcesUsed[index];
        const sourceArticles = data.articles || data.results || [];
        articles.push(
          ...sourceArticles.map((a) => normalizeArticle(a, sourceKey))
        );
      }
    });

    if (!articles.length) {
      throw new Error("No articles from any provider");
    }

    // 🔹 Deduplicate (title + url)
    const uniqueMap = new Map();
    articles.forEach((a) => {
      const key = `${a.title}-${a.url}`;
      if (!uniqueMap.has(key)) uniqueMap.set(key, a);
    });

    let uniqueArticles = Array.from(uniqueMap.values());

    // 🔹 Intelligent ranking
    uniqueArticles.sort((a, b) => {
      const timeDiff =
        new Date(b.publishedAt) - new Date(a.publishedAt);
      if (timeDiff !== 0) return timeDiff;

      return (
        (SOURCE_PRIORITY[b._sourceKey] || 0) -
        (SOURCE_PRIORITY[a._sourceKey] || 0)
      );
    });

    // 🔹 Remove internal field
    uniqueArticles = uniqueArticles.map(({ _sourceKey, ...rest }) => rest);

    const meta = {
      category,
      totalArticles: uniqueArticles.length,
      sourcesUsed,
      cached: false,
      lastUpdated: new Date().toISOString()
    };

    // 🔹 Cache result
    cache[category] = {
      timestamp: Date.now(),
      articles: uniqueArticles,
      meta
    };

    return res.json({ meta, articles: uniqueArticles });
  } catch (error) {
    console.error("❌ Multi-source fetch failed — serving fallback");
    return res.json({
      meta: {
        category,
        totalArticles: fallbackData?.articles?.length || 0,
        sourcesUsed: [],
        cached: false,
        lastUpdated: new Date().toISOString()
      },
      articles: fallbackData?.articles || []
    });
  }
});

// ================= START =================
app.listen(PORT, () => {
  console.log(`🚀 BACKEND running at http://localhost:${PORT}`);
});
