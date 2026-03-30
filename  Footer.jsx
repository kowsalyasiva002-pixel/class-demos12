import React from "react";
import "./Footer.css";
import footerData from "./footerData.json";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Sections (Left side columns) */}
        {footerData.sections.map((section, index) => (
          <div className="footer-col" key={index}>
            <h3>{section.title}</h3>
            <ul>
              {section.links.map((link, i) => (
                <li key={i}>
                  <a href={link.url}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact Section (Right side) */}
        <div className="footer-col contact">
          <h3>{footerData.contact.title}</h3>

          <p>
            <strong>Toll Free - </strong>
            {footerData.contact.phone}
          </p>

          <p>{footerData.contact.timing}</p>

          <p>
            <strong>Email - </strong>
            {footerData.contact.email}
          </p>

          {/* Social Icons */}
          <h4>Connect with us</h4>
          <div className="social-icons">
            {footerData.social.map((s, i) => (
              <a key={i} href={s.url}>
                <i className={s.icon}></i>
              </a>
            ))}
          </div>

          {/* App Download */}
          <h4>Download the App</h4>
          <div className="app-buttons">
            {footerData.apps.map((app, i) => (
              <a key={i} href={app.url}>
                <img src={app.image} alt={app.name} />
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>{footerData.footerText}</p>
      </div>
    </footer>
  );
};

export default Footer;