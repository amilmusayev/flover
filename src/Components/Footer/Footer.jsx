import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import "./Footer.css";
import ChatBot from "../Chatbot/ChatBot";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Şirkət adı və qısa info */}
        <div className="footer-about">
          <h2>Ağ Çiçəyim</h2>
          <p>Sevginizi və gözəlliyi çatdırmaq üçün ən təzə güllər və dekor xidmətləri.</p>

          {/* Sosial ikonlar */}
          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"><FaFacebookF /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
            <a href="https://wa.me/994501234567" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
          </div>
        </div>

        {/* Navigasiya linkləri */}
        <div className="footer-links">
          <h3>Sürətli keçidlər</h3>
          <ul>
            <li><Link to="/">Ana səhifə</Link></li>
            <li><Link to="/haqqinda">Haqqında</Link></li>
            <li><Link to="/dekor">Dekor</Link></li>
            <li><Link to="/elaqe">Əlaqə</Link></li>
          </ul>
        </div>

        {/* Əlaqə məlumatları */}
        <div className="footer-contact">
          <h3>Əlaqə</h3>
          <p>📍 Bakı, Azərbaycan</p>
          <p>📞 +994 50 123 45 67</p>
          <p>✉️ info@agciceyim.az</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Ağ Çiçəyim. Bütün hüquqlar qorunur.</p>
      </div>
      {/* ChatBot sağ aşağıda */}
      <ChatBot />
    </footer>
  );
}

export default Footer;
