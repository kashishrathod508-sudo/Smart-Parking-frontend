import React from "react";
import "../assets/css/HomePage.css";
     

const Footer = () => {
  return (
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-col footer-brand">
            <a href="/" className="footer-logo">
              SpotSaver
            </a>
            <p className="footer-text">
              Find Your Spot, Save Your Time.
            </p>
          </div>

          <div className="footer-col footer-contact">
            <p className="footer-text">
              123 Parking Way, City Center
              <br />
              support@spotsaver.com
            </p>
          </div>

          <div className="footer-col footer-social">
            <div className="social-bar">
              <a href="#" className="social-icon">X</a>
              <a href="#" className="social-icon">IG</a>
              <a href="#" className="social-icon">FB</a>
              <a href="#" className="social-icon">LI</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom-text">
            © 2026 SpotSaver. Find Your Spot, Save Your Time.
          </p>
        </div>
      </footer>
  );
}   
export default Footer;