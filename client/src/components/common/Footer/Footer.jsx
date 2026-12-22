import { Link } from "react-router-dom";

import './Footer.css'

function Footer(){

  return (
    <footer className="site-footer">
    <div className="footer-top">
        <div className="footer-col brand-col">
            
            <div className="footer-logo">
                <span className="footer-icon-placeholder"><i className="ri-heart-pulse-fill"></i></span> <strong>Precure</strong>
            </div>
            <p className="brand-desc">Top-tier medical care and advanced diagnostics driven by tech and professional expertise.</p>
            <div className="footer-socials">
                <span><i className="ri-instagram-line"></i></span>
                <span><i className="ri-facebook-circle-line"></i></span>
                <span><i className="ri-twitter-x-line"></i></span>
                <span><i className="ri-youtube-line"></i></span>
            </div>
        </div>

        <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/departments">Departments</Link></li>
                <li><Link to="/doctors">Doctors</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
        </div>

        <div className="footer-col">
            <h3>Departments</h3>
            <ul>
                <li><a href="#">Cardiology</a></li>
                <li><a href="#">Neurology</a></li>
                <li><a href="#">Gastroenterology</a></li>
                <li><a href="#">Orthopedics</a></li>
            </ul>
        </div>

        <div className="footer-col contact-col">
            <h3>Stay Updated</h3>
            <p>Subscribe to our newsletter for latest medical updates.</p>
            <div className="newsletter-form">
                <input type="email" placeholder="Your Email Address"/>
                <button type="submit">Subscribe <i className="ri-corner-down-left-line"></i></button>
            </div>
        </div>
    </div>

    <hr className="footer-divider"/>

    <div className="footer-bottom">
        <p>&copy; 2026 precure. All rights reserved.</p>
        <div className="footer-legal">
            <a href="#">Terms & Conditions</a>
            <a href="#">Privacy Policy</a>
        </div>
    </div>
  </footer>
  );
}


export default Footer;