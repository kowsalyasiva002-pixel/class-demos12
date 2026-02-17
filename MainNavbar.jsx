import React, { useState } from "react";
import {
  FaChevronDown,
  FaHeadphones,
  FaUserCircle,
  FaBars,
} from "react-icons/fa";

import MegaMenu from "./MegaMenus";
import TenantsMegaMenu from "./TenantsMegaMenu";
import OwnersMegaMenu from "./OwnersMegaMenu";
import DealersDropdown from "./ DealersDropdown";
import InsightsDropdown from "./InsightsDropdown";

import "./MainNavbar.css";

export default function MainNavbar() {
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

            <div className="buy-wrapper">
              <div className="location-dropdown">
                Buy in Hyderabad
                <span className="arrow">
                  <FaChevronDown />
                </span>
              </div>
            </div>
          </div>

          {/* CENTER */}
          <div className="nav-links">
            <span
              className={`nav-link ${openMenu === "buyers" ? "active" : ""}`}
              onMouseEnter={() => setOpenMenu("buyers")}
            >
              For Buyers
            </span>

            <span
              className={`nav-link ${openMenu === "tenants" ? "active" : ""}`}
              onMouseEnter={() => setOpenMenu("tenants")}
            >
              For Tenants
            </span>

            <span
              className={`nav-link ${openMenu === "owners" ? "active" : ""}`}
              onMouseEnter={() => setOpenMenu("owners")}
            >
              For Owners
            </span>

            <span
              className={`nav-link ${openMenu === "dealers" ? "active" : ""}`}
              onMouseEnter={() => setOpenMenu("dealers")}
            >
              For Dealers / Builders
            </span>

            <span
              className={`nav-link ${openMenu === "insights" ? "active" : ""}`}
              onMouseEnter={() => setOpenMenu("insights")}
            >
              Insights <span className="new-badge">NEW</span>
            </span>
          </div>

          {/* RIGHT */}
          <div className="navbar-right">
            <button className="post-btn">
              Post property <span className=" nav-free-badge">FREE</span>
            </button>

            <div className="icon-circle">
              <FaHeadphones />
            </div>

            <div className="profile-wrapper">
              <FaUserCircle className="profile-icon" />
              <span className="profile-dot"></span>
              <FaChevronDown className="profile-arrow" />
            </div>

            <FaBars className="menu-icon" />
          </div>
        </div>
      </div>

      {/* MEGA MENU OVERLAY */}
      {openMenu && (
        <div
          className="mega-overlay"
          onMouseLeave={() => setOpenMenu(null)}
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

