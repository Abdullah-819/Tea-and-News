// api/news.js

export default async function handler(req, res) {
  const category = req.query.category || "technology";

  // 🔹 Fallback data
  const fallbackData = {
    articles: [
      {
        title: "Tea and News (Fallback)",
        description:
          "Live news is temporarily unavailable. Showing fallback content.",
        image:
          "https://images.unsplash.com/photo-1522199710521-72d69614c702",
        publishedAt: new Date().toISOString(),
        source: { name: "Tea and News" },
        url: "https://example.com"
      }
    ]
  };

  // 🔴 If API key missing
  if (!process.env.GNEWS_API_KEY) {
    return res.status(200).json(fallbackData);
  }

  try {
    const apiUrl = `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&country=us&max=10&apikey=${process.env.GNEWS_API_KEY}`;

    const response = await fetch(apiUrl, {
      headers: {
        "User-Agent": "TeaAndNews/1.0",
        "Accept": "application/json"
      }
    });

    // 🔴 HTTP-level failure
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    // 🔴 GNews error or empty data
    if (!data.articles || !Array.isArray(data.articles)) {
      throw new Error("Invalid GNews response");
    }

    // ✅ REAL DATA
    return res.status(200).json(data);
  } catch (error) {
    // 🟡 Fallback only when truly failed
    return res.status(200).json(fallbackData);
  }
}
