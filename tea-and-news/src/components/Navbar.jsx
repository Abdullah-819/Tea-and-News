// src/components/Navbar.jsx
import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png";

const Navbar = ({
  onCategoryChange,
  activeCategory = "technology",
  onCountryChange,
  activeCountry = "us",
  isLiveMode,
  onExitLive
}) => {
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef(null);
  const navigate = useNavigate();

  const categories = [
    "technology",
    "business",
    "sports",
    "entertainment",
    "science"
  ];

  const countries = [
    { code: "us", label: "United States" },
    { code: "pk", label: "Pakistan" },
    { code: "in", label: "India" },
    { code: "sa", label: "Saudi Arabia" }
  ];

  const activeCountryObj =
    countries.find((c) => c.code === activeCountry) || countries[0];

  // 🔒 Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <Link to="/" onClick={() => onCategoryChange("technology")}>
          <img
            src={logo}
            alt="Tea and News Logo"
            style={{ height: "40px", objectFit: "contain" }}
          />
        </Link>
      </div>

      {/* 🟡 LIVE MODE NAVBAR */}
      {isLiveMode ? (
        <div className="live-nav-only">
          <button
            className="back-to-news-btn"
            onClick={onExitLive}
          >
            ← Back to News
          </button>
        </div>
      ) : (
        <>
          {/* Categories */}
          <ul className="nav-links">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  className={cat === activeCategory ? "active" : ""}
                  onClick={() => onCategoryChange(cat)}
                >
                  {cat.toUpperCase()}
                </button>
              </li>
            ))}
          </ul>

          {/* 🌍 Filter Dropdown */}
          <div className="filter-wrapper" ref={filterRef}>
            <button
              className="filter-btn"
              onClick={() => setFilterOpen((prev) => !prev)}
            >
              {activeCountryObj.label} ▾
            </button>

            {filterOpen && (
              <div className="filter-dropdown">
                {/* 🔴 LIVE NEWS */}
                <button
                  className="filter-item live-item"
                  onClick={() => {
                    navigate("/live");
                    setFilterOpen(false);
                  }}
                >
                  🔴 LIVE News
                </button>

                <div className="filter-divider" />

                {/* 🌍 Countries */}
                {countries.map((c) => (
                  <button
                    key={c.code}
                    className={`filter-item ${
                      activeCountry === c.code ? "active" : ""
                    }`}
                    onClick={() => {
                      onCountryChange(c.code);
                      setFilterOpen(false);
                    }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;
