
     import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaChevronDown,
  FaChevronUp,
  FaHeadphones,
  FaUserCircle,
} from "react-icons/fa";

import MegaMenu from "./MegaMenus";
import TenantsMegaMenu from "./TenantsMegaMenu";
import OwnersMegaMenu from "./OwnersMegaMenu";
import DealersDropdown from "./ DealersDropdown"; // ✅ fixed space
import InsightsDropdown from "./InsightsDropdown";
import BuyDropdown from "./BuyDropdown";

import "./MainNavbar.css";

export default function MainNavbar() {
  const navigate = useNavigate();

  const [activeItem, setActiveItem] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  const [showSupport, setShowSupport] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  /* ================= FUNCTIONS ================= */

  const toggleBuy = (e) => {
    e.stopPropagation();
    setActiveItem((prev) => (prev === "buy" ? null : "buy"));
  };

  const handleHover = (menu) => {
    setOpenMenu(menu);
    setActiveItem(menu);
  };

  const closeMenus = () => {
    setOpenMenu(null);
    setActiveItem(null);
  };

  /* CLOSE ON OUTSIDE CLICK */
  useEffect(() => {
    const handleClickOutside = () => {
      setShowSupport(false);
      setShowProfile(false);
      closeMenus();
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  /* ================= UI ================= */

  return (
    <>
      <nav className="main-navbar">
        
        {/* LEFT */}
        <div className="navbar-left">
          <img
            src="/nnacres_white_v2.png"
            alt="Logo"
            className="navbar-logo"
            onClick={() => navigate("/")}
          />

          <div
            className={`buy-wrapper ${activeItem === "buy" ? "active" : ""}`}
            onClick={toggleBuy}
          >
            Buy in Hyderabad
            <span className="arrow">
              {activeItem === "buy" ? <FaChevronUp /> : <FaChevronDown />}
            </span>
          </div>

         
        </div>

        {/* CENTER */}
        <div className="nav-links">
          <span onMouseEnter={() => handleHover("buyers")}>For Buyers</span>
          <span onMouseEnter={() => handleHover("tenants")}>For Tenants</span>
          <span onMouseEnter={() => handleHover("owners")}>For Owners</span>
          <span onMouseEnter={() => handleHover("dealers")}>
            For Dealers / Builders
          </span>
          <span onMouseEnter={() => handleHover("insights")}>
            Insights <span className="new-badge">NEW</span>
          </span>
        </div>

        {/* RIGHT */}
        <div className="navbar-right">

          <button
            className="post-btn-navbar"
            onClick={() => navigate("/post-property")}
          >
            Post property <span className="nav-free-badge">FREE</span>
          </button>

          {/* SUPPORT */}
          <div
            className="icon-circle"
            onClick={(e) => {
              e.stopPropagation();
              setShowSupport(!showSupport);
              setShowProfile(false);
            }}
          >
            <FaHeadphones />
          </div>

          {showSupport && (
            <div className="dropdown support-dropdown">
              <p>Customer Support</p>
              <p>Call: 1800-123-456</p>
            </div>
          )}

          {/* PROFILE */}
          <div
            className="profile-wrapper"
            onClick={(e) => {
              e.stopPropagation();
              setShowProfile(!showProfile);
            }}
          >
            <FaUserCircle />
            <span className="notification-dot"></span>
            <FaChevronDown />
          </div>

          {showProfile && (
            <div className="dropdown profile-dropdown">
              <p onClick={() => navigate("/login")}>Login</p>
              <p onClick={() => navigate("/register")}>Register</p>
            </div>
          )}
        </div>
      </nav>

      {/* MEGA MENU */}
      {openMenu && (
        <div className="mega-overlay" onMouseLeave={closeMenus}>
          {openMenu === "buyers" && <MegaMenu />}
          {openMenu === "tenants" && <TenantsMegaMenu />}
          {openMenu === "owners" && <OwnersMegaMenu />}
          {openMenu === "dealers" && <DealersDropdown />}
          {openMenu === "insights" && <InsightsDropdown />}
        </div>
      )}
    </>
  );
}