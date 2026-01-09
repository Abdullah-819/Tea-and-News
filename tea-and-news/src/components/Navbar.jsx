// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

const Navbar = ({ onCategoryChange, activeCategory = "technology" }) => {
  const categories = [
    "technology",
    "business",
    "sports",
    "entertainment",
    "science"
  ];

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
    </nav>
  );
};

export default Navbar;
