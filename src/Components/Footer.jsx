import React from "react";

import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          
          {/* Brand */}
          <div className="footer-col brand">
            <h3>
              <i className="bi bi-leaf text-success me-2"></i>
              Shambala Amma Coffe Works
            </h3>
            <p className="brand-desc">
              100% pure organic products directly from sustainable farms to your table.
            </p>
            <div className="social-icons">
              <a href="#" className="social-link" title="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="social-link" title="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="social-link" title="Twitter">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="social-link" title="YouTube">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Organic Products</a></li>
              <li><a href="#">Coffee Products</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><a href="#">Millets</a></li>
              <li><a href="#">Flours</a></li>
              <li><a href="#">Honey</a></li>
              <li><a href="#">Coffee</a></li>
              <li><a href="#">Pickles</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact Info</h4>
            <ul className="contact-list">
              <li>
                <i className="bi bi-geo-alt-fill text-success me-2"></i>
                Mysuru, Karnataka, India
              </li>
              <li>
                <i className="bi bi-telephone-fill text-success me-2"></i>
                +91 98765 43210
              </li>
              <li>
                <i className="bi bi-envelope-fill text-success me-2"></i>
                info@greenorganic.in
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="mb-3 mb-md-0">
                © 2026 Zorvixe Technologies. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <p>Designed with <i className="bi bi-heart-fill text-danger"></i> for nature</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
