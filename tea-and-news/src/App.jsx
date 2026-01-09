// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Category from "./pages/Category";
import Article from "./pages/Article";

import "./styles/main.css";

function App() {
  // 🔹 Global category state
  const [category, setCategory] = useState("technology");

  return (
    <Router>
      <div className="app">
        {/* Navbar with active category */}
        <Navbar
          onCategoryChange={setCategory}
          activeCategory={category}
        />

        <Routes>
          {/* Home uses real-time category */}
          <Route path="/" element={<Home category={category} />} />

          {/* Optional dynamic category route (future use) */}
          <Route path="/category/:name" element={<Category />} />

          {/* Article page */}
          <Route path="/article/:id" element={<Article />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
