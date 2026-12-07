import React from "react";
import flagIcon from "../assets/images/icons/16.png";

function Footer({ disclaimer, columns }) {
  return (
    <footer className="footer-container">
      <div className="footer-text">
        <p>{disclaimer}</p>
      </div>
      <hr className="footer-divider" />

      <div className="footer-list">
        {columns.map((sections, i) => (
          <div className="column" key={i}>
            {sections.map((section) => (
              <div key={section.title}>
                <h2>{section.title}</h2>
                <ul>
                  {section.links.map((link) => (
                    <li key={link}>
                      <a href="#">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="foot-a">
        <p>
          More ways to shop: <a href="#">Find an Apple Store</a> or
          <a href="#"> other retailer</a> near you. Or call
          <a href="#">1-800-MY-APPLE</a> (1-800-692-7753).
        </p>
      </div>
      <hr className="footer-divider" />
      <div className="footer-copyright">
        <p>Copyright © 2026 Apple Inc. All rights reserved.</p>
        <nav>
          <a href="#">Privacy Policy</a> | <a href="#">Terms of Use</a> |
          <a href="#">Sales and Refunds</a> | <a href="#">Legal</a> |
          <a href="#">Site Map</a>
        </nav>
        <p>
          <img
            src={flagIcon}
            alt=""
            style={{
              width: "16px",
              verticalAlign: "middle",
              marginRight: "5px",
            }}
          />
          United States
        </p>
      </div>
    </footer>
  );
}

export default Footer;
