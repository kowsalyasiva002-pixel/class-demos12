import React from "react";
import "./TopNavbar.css";
import {
  FaSearch,
  FaMicrophone,
  FaCrosshairs,
  FaUserCircle,
  FaBars,
} from "react-icons/fa";

export default function TopNavbar() {
  return (
    <header className="top-navbar">
      <div className="nav-container">

        {/* LEFT */}
        <div className="nav-left">
          <img
            src="/99acres-logo.png"
            alt="99acres"
            className="logo"
          />

          <div className="location">
            Buy in Hyderabad <span>▾</span>
          </div>
        </div>

        {/* CENTER SEARCH */}
        <div className="search-box">
          <select className="search-type">
            <option>Buy</option>
            <option>Rent</option>
            <option>Commercial</option>
          </select>

          <input
            type="text"
            placeholder="Enter Locality / Project / Society / Landmark"
          />

          <FaCrosshairs className="search-icon" />
          <FaMicrophone className="search-icon" />
          <FaSearch className="search-icon bold" />
        </div>

        {/* RIGHT */}
        <div className="nav-right">
          <button className="post-btn">
            Post property <span>FREE</span>
          </button>

          <FaUserCircle className="nav-icon" />
          <FaBars className="nav-icon" />
        </div>
      </div>
    </header>
  );
}
