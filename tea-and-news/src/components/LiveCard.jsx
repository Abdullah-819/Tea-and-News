// src/components/LiveCard.jsx
import React, { useState } from "react";

const LiveCard = ({ channel }) => {
  const [play, setPlay] = useState(false);

  return (
    <div className="news-card live-card" style={{ position: "relative" }}>
      {/* 🔴 LIVE Badge */}
      <div
        style={{
          position: "absolute",
          top: "10px",
          left: "10px",
          background: "red",
          color: "#fff",
          padding: "4px 8px",
          borderRadius: "6px",
          fontSize: "12px",
          fontWeight: "bold",
          zIndex: 10
        }}
      >
        LIVE
      </div>

      {/* ▶️ Poster OR Player */}
      {!play ? (
        <div
          onClick={() => setPlay(true)}
          style={{
            height: "180px",
            backgroundImage: `url(https://img.youtube.com/vi/${channel.youtubeId}/hqdefault.jpg)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "rgba(0,0,0,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: "28px"
            }}
          >
            ▶
          </div>
        </div>
      ) : (
        <iframe
          width="100%"
          height="180"
          src={`https://www.youtube.com/embed/${channel.youtubeId}?autoplay=1&mute=0`}
          title={channel.name}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}

      {/* 📺 Channel Info */}
      <div className="news-content">
        <h3>{channel.name}</h3>
        <small>Country: {channel.country.toUpperCase()}</small>
      </div>
    </div>
  );
};

export default LiveCard;
