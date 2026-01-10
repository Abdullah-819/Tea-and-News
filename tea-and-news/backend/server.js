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

// 🔹 Load fallback news
const fallbackPath = path.join(__dirname, "fallbackNews.json");
let fallbackData = null;

try {
  fallbackData = JSON.parse(fs.readFileSync(fallbackPath, "utf-8"));
  console.log("✅ Fallback news loaded successfully");
} catch (err) {
  console.error("❌ Failed to load fallbackNews.json", err);
}

// Health check
app.get("/", (req, res) => {
  res.send("Tea and News backend is running ☕📰");
});

// ✅ REAL NEWS ENDPOINT
app.get("/api/news", async (req, res) => {
  const category = req.query.category || "technology";

  // 🔴 If API key missing → fallback
  if (!process.env.GNEWS_API_KEY) {
    console.log("⚠️ GNEWS_API_KEY missing — serving fallback");
    return res.json(fallbackData);
  }

  try {
    const apiUrl = `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&country=us&max=10&apikey=${process.env.GNEWS_API_KEY}`;

    console.log("📰 Fetching real GNews data:", category);

    const response = await axios.get(apiUrl, {
      headers: {
        "User-Agent": "TeaAndNews/1.0",
        "Accept": "application/json"
      }
    });

    if (!response.data.articles) {
      throw new Error("Invalid GNews response");
    }

    return res.json(response.data);
  } catch (error) {
    console.error("❌ GNews fetch failed — serving fallback");
    return res.json(fallbackData);
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 BACKEND running at http://localhost:${PORT}`);
});
