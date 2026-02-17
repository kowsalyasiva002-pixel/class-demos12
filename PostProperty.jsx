import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PostProperty.css";

export default function PostProperty() {
  const [purpose, setPurpose] = useState("Sell");
  const [propertyType, setPropertyType] = useState("Residential");

  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/property-details", {
      state: {
        purpose,
        propertyType,
      },
    });
  };

  return (
    <div className="post-wrapper">
      {/* LEFT CONTENT */}
      <div className="post-left">
        <h1>
          Sell or Rent Property <br />
          <span>online faster</span> with 99acres.com
        </h1>

        <ul className="benefits">
          <li>Advertise for <b>FREE</b></li>
          <li>Get unlimited enquiries</li>
          <li>Get shortlisted buyers and tenants*</li>
          <li>Assistance in co-ordinating site visits*</li>
        </ul>

        <img
          src="/post-property-illustration.png"
          alt="post property"
          className="illustration"
        />
      </div>

      {/* RIGHT CARD */}
      <div className="post-card">
        <h3>Start posting your property, it’s free</h3>

        <p className="section-title">You're looking to …</p>
        <div className="pill-group">
          {["Sell", "Rent / Lease", "PG"].map((item) => (
            <button
              key={item}
              className={`pill ${purpose === item ? "active" : ""}`}
              onClick={() => setPurpose(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="section-title">And it’s a …</p>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              checked={propertyType === "Residential"}
              onChange={() => setPropertyType("Residential")}
            />
            Residential
          </label>

          <label>
            <input
              type="radio"
              checked={propertyType === "Commercial"}
              onChange={() => setPropertyType("Commercial")}
            />
            Commercial
          </label>
        </div>

        <div className="pill-group">
          <button className="pill">Flat / Apartment</button>
          <button className="pill">Independent House / Villa</button>
          <button className="pill">Independent / Builder Floor</button>
          <button className="pill">Plot / Land</button>
        </div>

        <p className="more">4 more ⌄</p>

        <p className="section-title">
          Your contact details for the buyer to reach you
        </p>
        <input
          type="text"
          placeholder="Phone Number"
          className="input"
        />

        <p className="login">
          Are you a registered user? <span>Login</span>
        </p>

        <button className="primary-btn" onClick={handleStart}>
          Start now
        </button>
      </div>
    </div>
  );
}
