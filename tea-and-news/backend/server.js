// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config({ path: "./.env" });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// 🔴 FORCE LOAD FALLBACK
const fallbackPath = path.join(__dirname, "fallbackNews.json");

let fallbackData = null;
try {
  fallbackData = JSON.parse(fs.readFileSync(fallbackPath, "utf-8"));
  console.log("✅ Fallback news loaded successfully");
} catch (err) {
  console.error("❌ FAILED TO LOAD fallbackNews.json", err);
}

// Health check
app.get("/", (req, res) => {
  res.send("Tea and News backend is running ☕📰");
});

// 🚨 FORCE FALLBACK ENDPOINT
app.get("/api/news", (req, res) => {
  console.log("📦 Serving fallback news");
  return res.json(fallbackData);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 BACKEND FORCE MODE running at http://localhost:${PORT}`);
});
