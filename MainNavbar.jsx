import React, { useState } from "react";
import {
  FaChevronDown,
  FaChevronUp,
  FaHeadphones,
  FaUserCircle,
  FaBars
} from "react-icons/fa";

import MegaMenu from "./MegaMenus";
import TenantsMegaMenu from "./TenantsMegaMenu";
import OwnersMegaMenu from "./OwnersMegaMenu";
import DealersDropdown from "./ DealersDropdown";
import InsightsDropdown from "./InsightsDropdown";
import BuyDropdown from "./BuyDropdown";

import "./MainNavbar.css";

export default function MainNavbar() {

  const [activeItem, setActiveItem] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <>
      <div className="main-navbar">
        <div className="navbar-container">

          {/* LEFT */}
          <div className="navbar-left">

            <img
              src="/nnacres_white_v2.png"
              alt="Logo"
              className="navbar-logo"
            />

            {/* BUY DROPDOWN */}
            <div
              className={`buy-wrapper ${activeItem === "buy" ? "active" : ""}`}
              onClick={() =>
                setActiveItem(activeItem === "buy" ? null : "buy")
              }
            >

              <div className="location-dropdown">

                Buy in Hyderabad

                {/* ARROW CHANGE */}
                <span className="arrow">
                  {activeItem === "buy" ? (
                    <FaChevronUp />
                  ) : (
                    <FaChevronDown />
                  )}
                </span>

              </div>

              {/* DROPDOWN */}
              {activeItem === "buy" && (
                <div className="buy-dropdown">
                  <BuyDropdown />
                </div>
              )}

            </div>
          </div>

          {/* CENTER */}
          <div className="nav-links">

            <span
              className={`nav-link ${activeItem === "buyers" ? "active" : ""}`}
              onMouseEnter={() => {
                setOpenMenu("buyers");
                setActiveItem("buyers");
              }}
            >
              For Buyers
            </span>

            <span
              className={`nav-link ${activeItem === "tenants" ? "active" : ""}`}
              onMouseEnter={() => {
                setOpenMenu("tenants");
                setActiveItem("tenants");
              }}
            >
              For Tenants
            </span>

            <span
              className={`nav-link ${activeItem === "owners" ? "active" : ""}`}
              onMouseEnter={() => {
                setOpenMenu("owners");
                setActiveItem("owners");
              }}
            >
              For Owners
            </span>

            <span
              className={`nav-link ${activeItem === "dealers" ? "active" : ""}`}
              onMouseEnter={() => {
                setOpenMenu("dealers");
                setActiveItem("dealers");
              }}
            >
              For Dealers / Builders
            </span>

            <span
              className={`nav-link ${activeItem === "insights" ? "active" : ""}`}
              onMouseEnter={() => {
                setOpenMenu("insights");
                setActiveItem("insights");
              }}
            >
              Insights <span className="new-badge">NEW</span>
            </span>

          </div>

          {/* RIGHT */}
          <div className="navbar-right">

            <button className="post-btn">
              Post property
              <span className="nav-free-badge">FREE</span>
            </button>

            {/* HEADPHONES */}
            <div
              className={`icon-circle ${activeItem === "support" ? "active" : ""}`}
              onClick={() => setActiveItem("support")}
            >
              <FaHeadphones />
            </div>

            {/* PROFILE */}
            <div
              className={`profile-wrapper ${activeItem === "profile" ? "active" : ""}`}
              onClick={() => setActiveItem("profile")}
            >
              <FaUserCircle className="profile-icon" />
              <span className="profile-dot"></span>
              <FaChevronDown className="profile-arrow" />
            </div>

            {/* HAMBURGER */}
            <FaBars
              className={`menu-icon ${activeItem === "menu" ? "active" : ""}`}
              onClick={() => setActiveItem("menu")}
            />

          </div>

        </div>
      </div>

      {/* MEGA MENU */}
      {openMenu && (
        <div
          className="mega-overlay"
          onMouseLeave={() => {
            setOpenMenu(null);
            setActiveItem(null);
          }}
        >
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