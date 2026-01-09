// src/pages/Category.jsx
import React from "react";
import { useParams } from "react-router-dom";

const Category = () => {
  const { name } = useParams();

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h1>Category: {name}</h1>
      <p>List of news articles for {name} will appear here.</p>
    </div>
  );
};

export default Category;
