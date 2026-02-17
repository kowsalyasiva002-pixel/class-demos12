import React, { useState } from "react";
import {
  FaChevronDown,
  FaSearch,
  FaMicrophone,
  FaUserCircle,
  FaBars,
  FaRupeeSign
} from "react-icons/fa";

import "./FlatsPage.css";
import flatPageData from "./flatsPageData";
import { filtersConfig } from "./filtersConfigure";

export default function FlatsPage() {
  /* ================= STATE ================= */

  const [activeTopFilter, setActiveTopFilter] = useState(null);

  const [selected, setSelected] = useState({});
  const [budget, setBudget] = useState({ min: "No min", max: "No max" });
  const [area, setArea] = useState({
    unit: "sq.ft",
    min: "No min",
    max: "No max"
  });

  const [openSection, setOpenSection] = useState({});

  /* ================= FUNCTIONS ================= */

  const toggleSelection = (key, value) => {
    setSelected((prev) => {
      const list = prev[key] || [];

      if (list.includes(value)) {
        return { ...prev, [key]: list.filter((v) => v !== value) };
      }

      return { ...prev, [key]: [...list, value] };
    });
  };

  const clearSection = (key) => {
    setSelected((prev) => ({ ...prev, [key]: [] }));
  };

  const clearAll = () => {
    setSelected({});
    setBudget({ min: "No min", max: "No max" });
    setArea({ unit: "sq.ft", min: "No min", max: "No max" });
  };

  /* ================= REUSABLE SECTION ================= */

  const Section = ({ title, children, sectionKey }) => (
    <div className="filter-section">
      <div
        className="section-header"
        onClick={() =>
          setOpenSection((prev) => ({
            ...prev,
            [sectionKey]: !prev[sectionKey]
          }))
        }
      >
        <span>{title}</span>
        <FaChevronDown
          className={openSection[sectionKey] ? "rotate" : ""}
        />
      </div>

      {openSection[sectionKey] && (
        <div className="section-body">{children}</div>
      )}
    </div>
  );

  const Pills = ({ data, keyName }) => (
    <div className="pill-container">
      {data.map((item) => {
        const value = typeof item === "string" ? item : item.name;
        const active = selected[keyName]?.includes(value);

        return (
          <div
            key={value}
            className={`pill ${active ? "active" : ""}`}
            onClick={() => toggleSelection(keyName, value)}
          >
            {active ? "✓" : "+"} {value}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="flats-page">

      {/* ================= NAVBAR ================= */}

      <div className="navbar">
        <div className="logo">99acres</div>

        <div className="nav-center">
          <div className="buy-dropdown">
            Buy <FaChevronDown />
          </div>

          <div className="selected-city">
            Hyderabad <span className="close">×</span>
          </div>

          <div className="add-more">Add more</div>
        </div>

        <div className="search-container">
          <input placeholder="Search locality / project" />
          <FaMicrophone className="icon" />
          <FaSearch className="icon" />
        </div>

        <div className="nav-right">
          <button className="post-btn">
            Post property
            <span className="free-badge">FREE ✨</span>
          </button>
          <FaUserCircle className="profile-icon" />
          <FaBars className="menu-icon" />
        </div>
      </div>

      {/* ================= TOP FILTER CHIPS ================= */}

      <div className="top-filter-bar">
        {flatPageData.filters.map((filter) => (
          <button
            key={filter.id}
            className="top-chip"
            onClick={() =>
              setActiveTopFilter(
                activeTopFilter === filter.id ? null : filter.id
              )
            }
          >
            {filter.label}
            {filter.id === "budget" && (
              <FaRupeeSign className="rupee-icon" />
            )}
            <FaChevronDown />
          </button>
        ))}
      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="content-wrapper">

        {/* ================= LEFT SIDEBAR FILTERS ================= */}

        <div className="left-filters">

          <div className="applied-header">
            <h3>Applied Filters</h3>
            <span className="clear-all" onClick={clearAll}>
              Clear All
            </span>
          </div>

          <Section title="Budget" sectionKey="budget">
            <div className="dropdown-row">
              <select
                value={budget.min}
                onChange={(e) =>
                  setBudget({ ...budget, min: e.target.value })
                }
              >
                <option>No min</option>
                {filtersConfig.budget.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>

              <select
                value={budget.max}
                onChange={(e) =>
                  setBudget({ ...budget, max: e.target.value })
                }
              >
                <option>No max</option>
                {filtersConfig.budget.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
          </Section>

          <Section title="Type of Property" sectionKey="propertyType">
            <Pills
              data={filtersConfig.propertyType}
              keyName="propertyType"
            />
          </Section>

          <Section title="No. of Bedrooms" sectionKey="bedrooms">
            <Pills
              data={filtersConfig.bedrooms}
              keyName="bedrooms"
            />
          </Section>

          <Section title="Construction Status" sectionKey="construction">
            <Pills
              data={filtersConfig.constructionStatus}
              keyName="constructionStatus"
            />
          </Section>

          <Section title="Posted By" sectionKey="postedBy">
            <Pills
              data={filtersConfig.postedBy}
              keyName="postedBy"
            />
          </Section>

          <Section title="Area" sectionKey="area">
            <div className="dropdown-row">
              <select
                value={area.unit}
                onChange={(e) =>
                  setArea({ ...area, unit: e.target.value })
                }
              >
                {filtersConfig.areaUnits.map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>

              <select
                value={area.min}
                onChange={(e) =>
                  setArea({ ...area, min: e.target.value })
                }
              >
                <option>No min</option>
                {filtersConfig.areaValues.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>

              <select
                value={area.max}
                onChange={(e) =>
                  setArea({ ...area, max: e.target.value })
                }
              >
                <option>No max</option>
                {filtersConfig.areaValues.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </div>
          </Section>

        </div>

        {/* ================= RIGHT PROPERTY LIST ================= */}

        <div className="right-content">
          <h2>Property Listings Area</h2>
        </div>

      </div>
    </div>
  );
}


