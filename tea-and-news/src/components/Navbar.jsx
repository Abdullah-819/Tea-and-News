// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";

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
      {/* Logo / Brand */}
      <div className="logo">
        <Link to="/" onClick={() => onCategoryChange("technology")}>
          Tea and News ☕📰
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
