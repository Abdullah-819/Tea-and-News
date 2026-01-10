// src/App.jsx
import Live from "./pages/Live";
import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate
} from "react-router-dom";
import { PacmanLoader } from "react-spinners";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Article from "./pages/Article";

import "./styles/main.css";

/* 🔁 Wrapper to access router hooks */
function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  // 🔹 Global category
  const [category, setCategory] = useState("technology");

  // 🔹 Global country
  const [country, setCountry] = useState("us");

  // 🔹 Detect LIVE mode from route
  const isLiveMode = location.pathname.startsWith("/live");

  return (
    <div className="app">
      <Navbar
        onCategoryChange={(cat) => {
          setCategory(cat);
          navigate("/"); // always return to home on category click
        }}
        activeCategory={category}
        onCountryChange={setCountry}
        activeCountry={country}
        isLiveMode={isLiveMode}
        onExitLive={() => navigate("/")}
      />

      <Routes>
        <Route
          path="/"
          element={<Home category={category} country={country} />}
        />
        <Route path="/live" element={<Live />} />
        <Route path="/category/:name" element={<Category />} />
        <Route path="/article/:id" element={<Article />} />
      </Routes>

      <Footer />
    </div>
  );
}

function App() {
  const [appLoading, setAppLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setAppLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (appLoading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background:
            "radial-gradient(circle at center, #1a1a1a, #0e0e0e)"
        }}
      >
        <PacmanLoader
          size={32}
          color="#ffcc00"
          speedMultiplier={3.4}
        />
      </div>
    );
  }

  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
