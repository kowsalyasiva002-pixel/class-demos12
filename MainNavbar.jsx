import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaChevronDown,
  FaChevronUp,
  FaHeadphones,
  FaUserCircle,
  FaBars,
  FaChevronRight
} from "react-icons/fa";

import MegaMenu from "./MegaMenus";
import TenantsMegaMenu from "./TenantsMegaMenu";
import OwnersMegaMenu from "./OwnersMegaMenu";
import DealersDropdown from "./ DealersDropdown";
import InsightsDropdown from "./InsightsDropdown";
import BuyDropdown from "./BuyDropdown";

import "./MainNavbar.css";

export default function MainNavbar() {
  const navigate = useNavigate();

  const [activeItem, setActiveItem] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  const [showSupport, setShowSupport] = useState(false);
  const [showInternational, setShowInternational] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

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

  /* PHONE VALIDATION */
  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");

    if (value.length > 10) return;

    setPhone(value);

    if (value && value.length !== 10) {
      setError("Enter valid 10-digit number");
    } else {
      setError("");
    }
  };

  /* EMAIL VALIDATION */
  const validateEmail = (value) => {
    setEmail(value);
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regex.test(value)) {
      setEmailError("Enter valid email");
    } else {
      setEmailError("");
    }
  };

  const handleContinue = async () => {
    if (phone.length !== 10) {
      setError("Enter valid 10-digit number");
      return;
    }

    try {
      const res = await fetch("https://your-api.com/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ phone: "+91" + phone })
      });

      const data = await res.json();
      console.log(data);
    } catch (err) {
      console.error(err);
    }
  };

  /* CLOSE ON OUTSIDE CLICK */
  useEffect(() => {
    const handleClickOutside = () => {
      setShowSupport(false);
      setShowInternational(false);
      setShowProfile(false);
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

          {activeItem === "buy" && (
            <div className="buy-overlay" onClick={closeMenus}>
              <BuyDropdown />
            </div>
          )}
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
          <div className="support-wrapper">
            <div
              className="icon-circle"
              onClick={(e) => {
                e.stopPropagation();
                setShowSupport(!showSupport);
                setShowInternational(false);
              }}
            >
              <FaHeadphones />
            </div>

            {showSupport && (
              <div
                className="support-dropdown"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="contact-box">
                  <h4>CONTACT US</h4>
                  <h3>1800-41-99099</h3>

                  <div
                    className="intl-row"
                    onClick={() => setShowInternational(!showInternational)}
                  >
                    International <FaChevronRight />
                  </div>
                </div>

                {showInternational && (
                  <div className="international-box">
                    <p>UAE - 8000 18 2956</p>
                    <p>USA - 1 833 703-9807</p>
                    <p>UK - 8000 48 9253</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* PROFILE */}
          <div
            className="profile-wrapper"
            onClick={(e) => {
              e.stopPropagation();
              setShowProfile(!showProfile);
            }}
          >
            <FaUserCircle />

            {/* 🔴 RED DOT */}
            <span className="notification-dot"></span>

            <FaChevronDown />

            {showProfile && (
              <div
                className="profile-dropdown"
                onClick={(e) => e.stopPropagation()}
              >
                <h4 onClick={() => setShowLoginModal(true)}>
                  LOGIN / REGISTER
                </h4>

                <ul>
                  <li>My Activity</li>
                  <li>Recently Searched</li>
                  <li>Recently Viewed</li>
                  <li>Shortlisted</li>
                  <li>Contacted</li>
                </ul>
              </div>
            )}
          </div>

          <FaBars onClick={() => setActiveItem("menu")} />
        </div>
      </nav>

      {/* LOGIN MODAL */}
      {showLoginModal && (
        <div
          className="login-overlay"
          onClick={() => setShowLoginModal(false)}
        >
          <div
            className="login-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>Login / Register</h2>

            <div className="phone-input-box">
              <span>+91</span>
              <input
                type="text"
                value={phone}
                onChange={handlePhoneChange}
                placeholder="Enter mobile number"
              />
            </div>

            {error && <p className="error-text">{error}</p>}

            <button onClick={handleContinue}>Continue</button>

            <p className="or">OR</p>

            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => validateEmail(e.target.value)}
              className="email-input"
            />

            {emailError && <p className="error-text">{emailError}</p>}
          </div>
        </div>
      )}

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