// src/pages/Live.jsx
import React from "react";
import LiveCard from "../components/LiveCard";

const liveChannels = [
  {
    name: "Geo News",
    country: "pk",
    youtubeId: "O3DPVlynUM0"
  },
  {
    name: "ARY News",
    country: "pk",
    youtubeId: "n8g5Y8Y9Pek"
  },
  {
    name: "CNN Live",
    country: "us",
    youtubeId: "rs6kZbJMu9Q"
  },
  {
    name: "Al Jazeera English",
    country: "sa",
    youtubeId: "gCNeDWCI0vo"
  }
];

const Live = () => {
  return (
    <div className="home">
      <h1>🔴 LIVE News</h1>

      <div className="news-grid">
        {liveChannels.map((channel, index) => (
          <LiveCard key={index} channel={channel} />
        ))}
      </div>
    </div>
  );
};

export default Live;
