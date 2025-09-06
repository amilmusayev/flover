import React from "react";
import "../Guller/CategoryPage.css"; 
import { FaHeart } from "react-icons/fa";

function FavoritesPage({ favorites, toggleFavorite }) {
  return (
    <div className="products container">
      <h2 className="category-title">Sevimlilər ❤️</h2>

      {favorites.length === 0 ? (
        <p>Hələ sevimlin yoxdur 😔</p>
      ) : (
        favorites.map((item) => (
          <div key={item.id} className="card">
            <div className="card-img">
              <img src={item.img} alt={item.title} />
              <button 
                className="heart-btn" 
                onClick={() => toggleFavorite(item)}
                title="Sevimlilərdən çıxar"
              >
                <FaHeart color="red" />
              </button>
            </div>
            <div className="card-body">
              <h4 className="card-title">{item.title}</h4>
              <p className="card-price">{item.price} ₼</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default FavoritesPage;
