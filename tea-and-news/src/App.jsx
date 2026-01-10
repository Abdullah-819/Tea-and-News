// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { PacmanLoader } from "react-spinners";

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

  // 🔹 App bootstrap loader (runs ONCE)
  useEffect(() => {
    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 1200); // 1.2s loader (premium feel)

    return () => clearTimeout(timer);
  }, []);

  //  App-level Pacman Loader
if (appLoading) {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "radial-gradient(circle at center, #1a1a1a, #0e0e0e)"
      }}
    >
      <PacmanLoader
        size={32}                 
        color="#ffcc00"      
        speedMultiplier={3.4}   
        aria-label="App is loading"
      />
    </div>
  );
}


  return (
    <Router>
      <div className="app">
        <Navbar
          onCategoryChange={setCategory}
          activeCategory={category}
        />

        <Routes>
          <Route path="/" element={<Home category={category} />} />
          <Route path="/category/:name" element={<Category />} />
          <Route path="/article/:id" element={<Article />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
