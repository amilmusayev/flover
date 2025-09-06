import React, { useState } from "react";
import { flower } from "../alldata/flowerdata";
import { packOptions } from "../alldata/packdata";
import "./BuketYarat.css";

function BuketYarat({ cart, setCart }) {
  const [quantities, setQuantities] = useState({});
  const [selectedPack, setSelectedPack] = useState(null);

  // Flower miqdar artıra/azalt
  const handleQuantityChange = (id, value) => {
    setQuantities(prev => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + value) }));
  };

  // Flower səbətə əlavə et
  const handleAdd = (item) => {
    const quantity = quantities[item.id] || 0;
    if (quantity === 0) return;

    const existingIndex = cart.findIndex(c => c.id === item.id);
    const packName = selectedPack ? packOptions.find(p => p.id === selectedPack).name : null;
    let newCart = [...cart];

    if (existingIndex >= 0) {
      newCart[existingIndex].quantity += quantity;
    } else {
      newCart.push({
        id: item.id,
        title: item.name,
        img: item.image,
        price: item.price,
        quantity,
        pack: packName,
      });
    }

    setCart(newCart);
    setQuantities(prev => ({ ...prev, [item.id]: 0 }));
  };

  // Pack səbətə əlavə et
  const handlePackAdd = (pack) => {
    if (!pack) return;

    const existingIndex = cart.findIndex(c => c.id === `pack-${pack.id}`);
    let newCart = [...cart];

    if (existingIndex >= 0) {
      newCart[existingIndex].quantity += 1;
    } else {
      newCart.push({
        id: `pack-${pack.id}`,
        title: pack.name,
        img: pack.image,
        price: pack.price || 0,
        quantity: 1,
      });
    }

    setCart(newCart);
  };

  return (
    <div className="buket-container">
      {/* 🌿 Flower */}
      <h2 className="section-title">Anturaj</h2>
      <div className="cards">
        {flower.map(item => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} className="card-img" />
            <h3>{item.name}</h3>
            <p className="price">{item.price.toFixed(2)}₼</p>

            <div className="quantity-control">
              <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
              <span>{quantities[item.id] || 0}</span>
              <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
            </div>

            <button className="add-btn" onClick={() => handleAdd(item)}>Əlavə et</button>
          </div>
        ))}
      </div>

      {/* 🎀 Pack */}
      <h2 className="section-title">Bağlama</h2>
      <div className="cards">
        {packOptions.map(pack => (
          <div
            key={pack.id}
            className={`card pack-card ${selectedPack === pack.id ? "active" : ""}`}
            onClick={() => setSelectedPack(pack.id)}
          >
            <img src={pack.image} alt={pack.name} className="card-img" />
            <h3>{pack.name}</h3>
            <p className="price">{(pack.price || 0).toFixed(2)}₼</p>

            <button 
              className="add-btn"
              onClick={(e) => {
                e.stopPropagation(); 
                handlePackAdd(pack);
              }}
            >
              Əlavə et
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BuketYarat;
