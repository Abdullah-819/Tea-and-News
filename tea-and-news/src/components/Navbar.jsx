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
  const [menuOpen, setMenuOpen] = useState(false);

  const filterRef = useRef(null);
  const menuWrapperRef = useRef(null); // ✅ NEW: wrapper ref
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

  // 🔒 Close dropdowns on outside click (FIXED)
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(e.target)
      ) {
        setFilterOpen(false);
      }

      if (
        menuWrapperRef.current &&
        !menuWrapperRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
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

      {/* 🟡 LIVE MODE */}
      {isLiveMode ? (
        <div className="live-nav-only">
          <button
            className="back-to-news-btn active"
            onClick={onExitLive}
          >
            ← Back to News
          </button>
        </div>
      ) : (
        <>
          {/* 🍔 HAMBURGER + MENU WRAPPER */}
          <div ref={menuWrapperRef} style={{ position: "relative" }}>
            <button
              className="hamburger-btn"
              onClick={() => setMenuOpen((p) => !p)}
            >
              ☰
            </button>

            {/* 🍔 Mobile Menu */}
            {menuOpen && (
              <div className="mobile-menu">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      onCategoryChange(cat);
                      setMenuOpen(false);
                    }}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}

                <div className="filter-divider" />

                <button
                  className="live-item"
                  onClick={() => {
                    navigate("/live");
                    setMenuOpen(false);
                  }}
                >
                  🔴 LIVE News
                </button>

                {countries.map((c) => (
                  <button
                    key={c.code}
                    onClick={() => {
                      onCountryChange(c.code);
                      setMenuOpen(false);
                    }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Categories */}
          <ul className="nav-links desktop-only">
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

          {/* Desktop Filter */}
          <div className="filter-wrapper desktop-only" ref={filterRef}>
            <button
              className="filter-btn"
              onClick={() => setFilterOpen((p) => !p)}
            >
              {activeCountryObj.label} ▾
            </button>

            {filterOpen && (
              <div className="filter-dropdown">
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
