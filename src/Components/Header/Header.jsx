import React, { useState } from "react";
import "./Header.css";
import { RiUserShared2Line, RiUserHeartLine } from "react-icons/ri";
import { MdShoppingCartCheckout } from "react-icons/md";
import { FaLanguage } from "react-icons/fa";
import { menuItems } from "../alldata/buketlerData";
import { Link, useNavigate } from "react-router-dom";

function Header({ cart, setShowCart }) {
  const totalItems = cart.length;
  const [showLogin, setShowLogin] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Hardcoded admin məlumatı
  const ADMIN_EMAIL = "admin@mail.com";
  const ADMIN_PASS = "123456";

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      setError("");
      setShowLogin(false);
      navigate("/admin");
    } else {
      setError("Email və ya şifrə yanlışdır!");
    }
  };

  return (
    <div>
      {/* HEADER ÜST */}
      <div className="site-header container">
        <div className="site-header1">
          <Link to="/haqqinda">Xidmətlər</Link>
          <Link to="/catdirilma">Çatdırılma və Ödəniş</Link>
          <Link to="/map">Filiallar</Link>
          <Link to="/status">Statuslar</Link>
        </div>

        <div className="header-left">
          <Link to="/">
            <img
              src="https://agciceyim.az/template/design/assets/images/ag2.svg"
              alt="Logo"
              className="logo"
            />
          </Link>
        </div>

        <div className="site-header3">
          {/* Login */}
          <i className="gray" onClick={() => setShowLogin(true)}>
            <RiUserShared2Line size={20} />
          </i>

          {/* Cart */}
          <button
            onClick={() => setShowCart(true)}
            className="cart-link"
            style={{
              position: "relative",
              border: "none",
              background: "transparent",
              cursor: "pointer",
            }}
          >
            <MdShoppingCartCheckout size={24} />
            <span className="cart-count">{totalItems}</span>
          </button>

          {/* Favorites */}
          <Link className="gray" to="/favorites">
            <RiUserHeartLine size={22} />
          </Link>
        </div>
      </div>

      {/* HEADER ALT MENU */}
      <div className="site-header4">
        <ul className="site-header5 container">
          {menuItems.map((menu, index) => (
            <li key={index} className={menu.dropdown.length ? "dropdown" : ""}>
              {menu.title === "Endirimlər" ? (
                <Link className="endirim" to="/discount">
                  {menu.title}
                </Link>
              ) : menu.title === "Buket yarat" ? (
                <Link to="/buket-yarat" className="buket-yarat-link">
                  {menu.title}
                </Link>
              ) : (
                <>
                  {menu.title}
                  {menu.dropdown.length > 0 && (
                    <ul className="dropdown-content">
                      {menu.dropdown.map((item, idx) => (
                        <li key={idx}>
                          <Link to={`/category/${item}`}>{item}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* LOGIN MODAL */}
      {showLogin && (
        <div className="modal-overlay" onClick={() => setShowLogin(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{isLogin ? "Daxil ol" : "Hesab yarat"}</h2>
            <form onSubmit={handleLogin}>
              {!isLogin && <input type="text" placeholder="Ad Soyad" required />}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Şifrə"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {error && <p className="login-error">{error}</p>}
              <button type="submit" className="login-btn">
                {isLogin ? "Daxil ol" : "Qeydiyyat"}
              </button>
            </form>
            <p>
              {isLogin ? "Hesabınız yoxdur?" : "Artıq hesabınız var?"}{" "}
              <span className="switch-link" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? "Hesab yarat" : "Daxil ol"}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Header;
