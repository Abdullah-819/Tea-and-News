// src/components/NewsCard.jsx
import React from "react";

const NewsCard = ({ news }) => {
  const openArticle = () => {
    if (news.url) {
      window.open(news.url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="news-card" onClick={openArticle}>
      <img
        src={news.image}
        alt={news.title}
        onError={(e) => {
          e.target.src = "/assets/images/default.jpg";
        }}
      />

      <div className="news-content">
        <h3>{news.title}</h3>
        <p>{news.summary}</p>
        <small>
          {news.date} | {news.category}
        </small>

        <span className="read-more">Read full article →</span>
      </div>
    </div>
  );
};

export default NewsCard;
