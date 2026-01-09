// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import NewsCard from "../components/NewsCard";

const Home = ({ category }) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_GNEWS_API_KEY;

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(
          `https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&country=us&max=10&apikey=${API_KEY}`
        );

        const data = await res.json();

        if (!data.articles) {
          throw new Error("No articles returned");
        }

        setNews(data.articles);
      } catch (err) {
        console.error(err);
        setError("Failed to load news.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category]); // 🔑 refetch when category changes

  if (loading) {
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        ☕ Brewing {category} news...
      </p>
    );
  }

  if (error) {
    return (
      <p style={{ textAlign: "center", marginTop: "50px", color: "red" }}>
        {error}
      </p>
    );
  }

  return (
    <div className="home">
      <h1>{category.toUpperCase()} News ☕📰</h1>

      <div className="news-grid">
        {news.map((item, index) => (
          <NewsCard
            key={index}
            news={{
              title: item.title,
              summary: item.description,
              image: item.image || "/assets/images/default.jpg",
              category: item.source?.name || category,
              date: new Date(item.publishedAt).toDateString(),
              url: item.url
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
