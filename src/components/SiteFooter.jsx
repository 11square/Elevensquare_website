import React from 'react';
import { Link } from 'react-router-dom';
import { SUB_LINKS } from '../data/nav';

export default function SiteFooter() {
  return (
    <footer className="lp-footer">
      <div className="lp-container lp-footer-grid">
        <div>
          <div className="lp-logo">
            <span className="lp-logo-word">ELEVENSQUARE<span className="lp-logo-dot">.</span></span>
          </div>
          <p>
            ElevenSquare is a studio-grade ERP built for interior design firms. From BOQs and
            moodboards to vendor POs, site execution and client billing — one platform connects
            your studio, sites and accounts.
          </p>
        </div>
        <div>
          <h4>Solutions</h4>
          <ul>
            <li><Link to={SUB_LINKS['ARC Pro']}>ARC Pro</Link></li>
            <li><Link to={SUB_LINKS['MES Pro']}>MES Pro</Link></li>
          </ul>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to={SUB_LINKS.About}>About Us</Link></li>
            <li><Link to="/pricing">Check Pricing</Link></li>
            <li><Link to={SUB_LINKS['Case Studies']}>Customer Stories</Link></li>
            <li><Link to={SUB_LINKS["What's New"]}>What's New</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4>Important Links</h4>
          <ul>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
            <li><a href="#partner">Channel Partner Program</a></li>
            <li><a href="#advertise">Advertise with Us</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="lp-footer-contact">
            <li>
              <a href="mailto:hello@elevensquare.com">
                <span className="lp-foot-ico" aria-hidden="true">✉</span>
                hello@elevensquare.com
              </a>
            </li>
            <li>
              <a href="tel:+918610713197">
                <span className="lp-foot-ico" aria-hidden="true">📞</span>
                +91 86107 13197
              </a>
            </li>
            <li>
              <a href="https://wa.me/918610713197?text=Hi%20Elevensquare%2C%20I%27m%20interested%20in%20your%20services" target="_blank" rel="noopener noreferrer">
                <span className="lp-foot-ico" aria-hidden="true" style={{ color: '#25D366' }}>◉</span>
                WhatsApp Us
              </a>
            </li>
            <li className="lp-foot-addr">
              <span className="lp-foot-ico" aria-hidden="true">📍</span>
              Elevensquare Infotech Pvt Ltd, Madurai, India
            </li>
          </ul>
        </div>
      </div>
      <div className="lp-container lp-footer-bottom">
        <p>Copyright © {new Date().getFullYear()} ElevenSquare</p>
        <div className="lp-socials">
          <a href="#fb" aria-label="Facebook">f</a>
          <a href="#ig" aria-label="Instagram">i</a>
          <a href="#li" aria-label="LinkedIn">in</a>
          <a href="#yt" aria-label="YouTube">▶</a>
        </div>
      </div>
    </footer>
  );
}
