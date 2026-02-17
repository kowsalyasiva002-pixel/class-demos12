import React, { useState } from "react";
import "./BuyDropdown.css";
import { FaSearch, FaChevronDown, FaChevronRight } from "react-icons/fa";

const tabs = ["Buy", "Rent / Lease", "Plots/Land", "PG / Co-living"];

const cities = [
  "Buy in Hyderabad",
  "Buy in Western Mumbai",
  "Buy in Chennai South",
  "Buy in Coimbatore"
];

export default function ExploreRealEstate() {
  const [activeTab, setActiveTab] = useState("Buy");

  return (
    <div className="explore-wrapper">
      <div className="explore-card">
        <h1 className="title">Explore real estate in...</h1>

        {/* Tabs */}
        <div className="tabs">
          {tabs.map((tab) => (
            <div
              key={tab}
              className={`tab ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </div>
          ))}
        </div>

        {/* Search Box */}
        <div className="search-box">
          <div className="dropdown">
            Residential <FaChevronDown className="icon" />
          </div>

          <div className="divider" />

          <div className="city-search">
            <FaSearch className="search-icon" />
            <input type="text" placeholder="City Name" />
          </div>

          <button className="explore-btn">Explore</button>
        </div>

        {/* Continue Browsing */}
        <p className="continue-text">
          Continue browsing where you left off...
        </p>

        <div className="city-chips">
          {cities.map((city, index) => (
            <div key={index} className="chip">
              {city}
            </div>
          ))}
          <div className="chip arrow">
            <FaChevronRight />
          </div>
        </div>

        {/* Footer */}
        <div className="footer-links">
          <div className="left-links">
            <span>All India</span>
            <span>Dubai</span>
            <span>For NRI</span>
            <span className="international">
              International <small>Powered by listglobally.com</small>
            </span>
          </div>

          <div className="right-link">
            View top cities <FaChevronRight />
          </div>
        </div>
      </div>
    </div>
  );
}
 
