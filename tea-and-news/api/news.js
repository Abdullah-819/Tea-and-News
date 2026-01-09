// api/news.js
export default function handler(req, res) {
  // Static fallback news (deployment-safe)
  const data = {
    articles: [
      {
        title: "Tea and News launches modern React-based news platform",
        description:
          "A clean, fast, and modern news platform built with React and a secure backend proxy.",
        image:
          "https://images.unsplash.com/photo-1522199710521-72d69614c702",
        publishedAt: "2026-01-01T10:00:00Z",
        source: { name: "Tea and News" },
        url: "https://example.com"
      },
      {
        title: "Why backend proxies are essential for API-based apps",
        description:
          "Learn how backend caching and proxies protect API keys and improve reliability.",
        image:
          "https://images.unsplash.com/photo-1518770660439-4636190af475",
        publishedAt: "2026-01-01T09:00:00Z",
        source: { name: "Engineering Blog" },
        url: "https://example.com"
      }
    ]
  };

  res.status(200).json(data);
}
