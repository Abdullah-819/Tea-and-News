// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import NewsCard from "../components/NewsCard";
import ClipLoader from "react-spinners/ClipLoader";

const Home = ({ category, country }) => {
  const [allNews, setAllNews] = useState([]);
  const [visibleCount, setVisibleCount] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError("");
      setVisibleCount(10);

      try {
        const res = await fetch(
          `/api/news?category=${category}&country=${country}`
        );

        if (!res.ok) {
          throw new Error("Network error");
        }

        const data = await res.json();

        if (!data.articles || !Array.isArray(data.articles)) {
          throw new Error("Invalid API response");
        }

        setAllNews(data.articles);
      } catch (err) {
        console.error(err);
        setError("Failed to load news.");
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [category, country]);

  // 🔄 Light page loader (NOT app loader)
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "40vh"
        }}
      >
        <ClipLoader color="#1a73e8" size={40} />
      </div>
    );
  }

  // ❌ Error state
  if (error) {
    return (
      <p style={{ textAlign: "center", marginTop: "50px", color: "red" }}>
        {error}
      </p>
    );
  }

  const visibleNews = allNews.slice(0, visibleCount);

  return (
    <div className="home">
      <h1>
        {category.toLowerCase()} News {country.toUpperCase()} 
      </h1>

      <div className="news-grid">
        {visibleNews.map((item, index) => (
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

      {/* 🔽 Load More Button */}
      {visibleCount < allNews.length && (
        <div style={{ textAlign: "center", margin: "30px 0" }}>
          <button
            onClick={() => setVisibleCount((prev) => prev + 10)}
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              cursor: "pointer"
            }}
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
