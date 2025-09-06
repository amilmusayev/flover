import React, { useState, useEffect } from "react";
import "../Guller/CategoryPage.css";
import { FaTrash, FaMinus, FaPlus } from "react-icons/fa";

function CartModal({ cart, removeFromCart, setShowCart }) {
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
  const updated = {};
  cart.forEach(item => {
    updated[item.id] = quantities[item.id] || 1;
  });
  setQuantities(updated);
}, [cart]);


  const increment = (id) => setQuantities(prev => ({ ...prev, [id]: prev[id] + 1 }));
  const decrement = (id) => {
    if (quantities[id] === 1) {
      removeFromCart(cart.find(item => item.id === id));
      setQuantities(prev => { const newQ = { ...prev }; delete newQ[id]; return newQ; });
    } else {
      setQuantities(prev => ({ ...prev, [id]: prev[id] - 1 }));
    }
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * (quantities[item.id] || 1), 0);

  return (
    <div
      style={{
        position: "fixed",
        top: 0, left: 0,
        width: "100vw", height: "100vh",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex", justifyContent: "center", alignItems: "center",
        zIndex: 1000, padding: "10px"
      }}
      onClick={() => setShowCart(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%", maxWidth: "600px", maxHeight: "80vh",
          overflowY: "auto", backgroundColor: "#fff",
          borderRadius: "12px", padding: "20px", position: "relative"
        }}
      >
        <button
          onClick={() => setShowCart(false)}
          style={{
            position: "absolute", top: "15px", right: "15px",
            border: "none", background: "red", color: "#fff",
            padding: "5px 10px", borderRadius: "5px", cursor: "pointer"
          }}
        >✖</button>

        <h2 className="category-title" style={{ marginBottom: "20px" }}>Səbət 🛒</h2>

        {cart.length === 0 ? <p>Səbətiniz boşdur 😔</p> : (
          <div className="products" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
            {cart.map(item => (
              <div key={item.id} className="card">
                <div className="card-img">
                  <img src={item.img} alt={item.title} />
                  <button
                    className="heart-btn"
                    onClick={() => removeFromCart(item)}
                    title="Səbətdən çıxar"
                  >
                    <FaTrash color="red" />
                  </button>
                </div>
                <div className="card-body">
                  <h4 className="card-title">{item.title}</h4>
                  <p className="card-price">{item.price * (quantities[item.id] || 1)} ₼</p>
                  <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "5px" }}>
                    <button onClick={() => decrement(item.id)}><FaMinus /></button>
                    <span>{quantities[item.id]}</span>
                    <button onClick={() => increment(item.id)}><FaPlus /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {cart.length > 0 && (
          <>
            <hr style={{ margin: "15px 0" }} />
            <p style={{ fontWeight: "bold", fontSize: "18px", textAlign: "right" }}>Ümumi: {totalPrice} ₼</p>
            <button style={{
              width: "100%", padding: "12px", backgroundColor: "#ff6600",
              color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer",
              marginTop: "10px"
            }}>
              Sifarişi Tamamla
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default CartModal;
