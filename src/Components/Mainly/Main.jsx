import React, { useState } from "react";
import "./Main.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart as faHeartSolid,
  faWandMagicSparkles,
  faThumbsUp,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart as faHeartRegular, faMoon } from "@fortawesome/free-regular-svg-icons";
import { Link } from "react-router-dom";
import { products } from "../alldata/categoryData";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

function Main({ favorites, toggleFavorite, toggleCart }) {
  const trendProducts = products.filter((item) => item.trend);
  const vipProducts = products.filter((item) => item.vip);

  // Modal üçün state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const openModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setIsModalOpen(false);
  };

  return (
    <div>
      {/* -------- SLIDER -------- */}
      <div className="swiper">
        <Swiper
  spaceBetween={30}
  pagination={{ clickable: true }}
  autoplay={{ delay: 2500, disableOnInteraction: false }}
  loop={true}
  modules={[Pagination, Autoplay]}
  className="swiper"
>
  <SwiperSlide><img src="src/assets/img/slider1.jpg" alt="slider1" /></SwiperSlide>
  <SwiperSlide><img src="src/assets/img/slider2.jpg" alt="slider2" /></SwiperSlide>
  <SwiperSlide><img src="src/assets/img/slider3.jpg" alt="slider3" /></SwiperSlide>
  <SwiperSlide><img src="src/assets/img/slider4.jpg" alt="slider4" /></SwiperSlide>
</Swiper>

      </div>

      {/* -------- Trend Məhsullar -------- */}
      <div className="trend-section container">
        <h2>🔥 Trend Məhsullar</h2>
        <div className="trend-products">
          {trendProducts.map((item) => (
            <div className="trend-card" key={item.id}>
              <div className="trend-card-img">
                <img
                  src={item.img}
                  alt={item.title}
                  onClick={() => openModal(item)}
                  style={{ cursor: "pointer" }}
                />
                <div className="overlay"></div>
                <FontAwesomeIcon
                  icon={favorites.find((i) => i.id === item.id) ? faHeartSolid : faHeartRegular}
                  className="heart-icon"
                  onClick={() => toggleFavorite(item)}
                />
              </div>
              <div className="trend-card-info">
                <h3>{item.title}</h3>
                <p className="price">{item.price} AZN</p>
                <button className="add-cart-btn" onClick={() => toggleCart(item)}>
                  Səbətə əlavə et
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* -------- VIP Məhsullar -------- */}
      <div className="vip-section container">
        <h2>👑 VIP Məhsullar</h2>
        <div className="trend-products">
          {vipProducts.map((item) => (
            <div className="trend-card" key={item.id}>
              <div className="trend-card-img">
                <img
                  src={item.img}
                  alt={item.title}
                  onClick={() => openModal(item)}
                  style={{ cursor: "pointer" }}
                />
                <div className="overlay"></div>
                <FontAwesomeIcon
                  icon={favorites.find((i) => i.id === item.id) ? faHeartSolid : faHeartRegular}
                  className="heart-icon"
                  onClick={() => toggleFavorite(item)}
                />
              </div>
              <div className="trend-card-info">
                <h3>{item.title}</h3>
                <p className="price">{item.price} AZN</p>
                <button className="add-cart-btn vip-btn" onClick={() => toggleCart(item)}>
                  Səbətə əlavə et
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* -------- Xidmətlər Başlıq -------- */}
      <div className="main1">
        <h1>Xidmətlər</h1>
      </div>
      <div className="main2">
        <h3>Xoşbəxt anların ömür boyu xatırlanması üçün tərtib və dizayn</h3>
      </div>
      <div className="main3">
        <h3>işlərini peşəkarlara həvalə edin.</h3>
      </div>

      {/* -------- Kartlar (Tədbirlər / Dekor) -------- */}
      <main style={{ display: "flex", gap: "20px", justifyContent: "center", padding: "20px" }}>
        <div style={{
          width: "500px",
          height: "300px",
          borderRadius: "10px",
          backgroundImage: `url('src/assets/img/main3.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#00CFCF",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}>
          <h2 style={{ fontWeight: "700", fontSize: "28px", marginBottom: "8px" }}>TƏDBİRLƏR</h2>
          <p style={{ color: "#222", marginBottom: "40px", fontWeight: "400" }}>Korporativ, Toy, Yeni il və s.</p>
          <Link to={"/haqqinda"} style={{ color: "#00CFCF", fontWeight: "600", textDecoration: "underline", cursor: "pointer", width: "fit-content" }}>Ətraflı</Link>
        </div>

        <div style={{
          width: "500px",
          height: "300px",
          borderRadius: "10px",
          backgroundImage: `url('src/assets/img/main4.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#00CFCF",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}>
          <h2 style={{ fontWeight: "700", fontSize: "28px", marginBottom: "8px" }}>DEKOR</h2>
          <p style={{ color: "#222", marginBottom: "40px", fontWeight: "400" }}>Arka, Fotozona, Bəzəklər və s.</p>
          <Link to={"/dekor"} style={{ color: "#00CFCF", fontWeight: "600", textDecoration: "underline", cursor: "pointer", width: "fit-content" }}>Ətraflı</Link>
        </div>
      </main>

      {/* -------- Icon Kartlar -------- */}
      <div className="main5">
        <div className="main6-card">
          <FontAwesomeIcon className="icon" icon={faWandMagicSparkles} />
          <h3>Stil</h3>
          <p>Bənzərsiz</p>
        </div>
        <div className="main6-card">
          <FontAwesomeIcon className="icon" icon={faThumbsUp} />
          <h3>Keyfiyyət</h3>
          <p>Çiçəklər</p>
        </div>
        <div className="main6-card">
          <FontAwesomeIcon className="icon" icon={faMoon} />
          <h3>24/7</h3>
          <p>Xidmət</p>
        </div>
      </div>

      {/* -------- Modal -------- */}
      {isModalOpen && selectedProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={selectedProduct.img} alt={selectedProduct.title} />
            <h3>{selectedProduct.title}</h3>
            <p>{selectedProduct.price}.00 ₼</p>
            <button onClick={closeModal}>Bağla</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Main;
