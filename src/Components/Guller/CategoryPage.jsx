import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { products } from "../alldata/categoryData";
import "./CategoryPage.css";

function CategoryPage({ favorites, toggleFavorite, toggleCart }) {
  const { name } = useParams();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Məhsulları filterləyirik (yalnız kateqoriyaya görə)
  const filteredProducts = products.filter(
    (p) => p.category.trim().toLowerCase() === name.trim().toLowerCase()
  );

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
      <h2 className="category-title">{name}</h2>

      {filteredProducts.length > 0 ? (
        filteredProducts.map((item) => (
          <div className="card" key={item.id}>
            <div className="card-img">
              <img
                src={item.img}
                alt={item.title}
                onClick={() => openModal(item)}
                style={{ cursor: "pointer" }}
              />
              {item.discount && (
                <span className="discount-badge">Endirim</span>
              )}
              {/* Heart icon */}
              <button
                className="heart-btn"
                onClick={() => toggleFavorite(item)}
              >
                <FaHeart
                  color={favorites.find(f => f.id === item.id) ? "red" : "white"}
                  style={{ transition: "0.3s", cursor: "pointer" }}
                />
              </button>
              <button className="cart-btn" onClick={() => toggleCart(item)}>
                <FaShoppingCart />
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
        <p>Bu kateqoriyada məhsul yoxdur</p>
      )}

      {/* Modal */}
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

export default CategoryPage;
