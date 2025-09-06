import React, { useState } from "react";
import { products } from "../alldata/categoryData";
import "../Guller/CategoryPage.css";

function DiscountPage({  favorites, toggleCart, toggleFavorite }) {
  const discountedProducts = products.filter((p) => p.discount === true);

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
    <div className="products container">
      <h2 className="category-title">Endirimli Məhsullar</h2>
      {discountedProducts.length > 0 ? (
        discountedProducts.map((item) => (
          <div className="card" key={item.id}>
            <div className="card-img" onClick={() => openModal(item)} style={{ cursor: "pointer" }}>
              <img src={item.img} alt={item.title} />
              {item.discount && <span className="discount-badge">Endirim</span>}
              <button
                className="heart-btn"
                onClick={(e) => {
                  e.stopPropagation(); // modal clickinə mane olur
                  toggleFavorite(item);
                }}
              >
                {favorites.find((f) => f.id === item.id) ? "❤️" : "🤍"}
              </button>
            </div>
            <div className="card-body">
              <h4 className="card-title">{item.title}</h4>
              <p className="card-price">{item.price}.00 ₼</p>
              <button className="add-btn" onClick={() => toggleCart(item)}>
                Səbətə əlavə et
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>Endirimdə məhsul yoxdur</p>
      )}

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

export default DiscountPage;
