// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ClipLoader from "react-spinners/ClipLoader";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Category from "./pages/Category";
import Article from "./pages/Article";

import "./styles/main.css";

function App() {
  // 🔹 Global category state
  const [category, setCategory] = useState("technology");

  // 🔹 App-level loading state
  const [appLoading, setAppLoading] = useState(true);

  // 🔹 Simulate initial app loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 1200); // 1.2s loader (smooth UX)

    return () => clearTimeout(timer);
  }, []);

  // 🔄 App-level Loader
  if (appLoading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <ClipLoader size={60} color="#1a73e8" />
      </div>
    );
  }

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
