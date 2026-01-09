// src/pages/Article.jsx
import React from "react";
import { useParams } from "react-router-dom";

const Article = () => {
  const { id } = useParams();

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Article ID: {id}</h1>
      <p>Full article content will appear here.</p>
    </div>
  );
};

export default Article;
