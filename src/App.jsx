import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';

import Header from './Components/Header/Header';
import Main from './Components/Mainly/Main';
import Footer from './Components/Footer/Footer';
import Haqqinda from './Components/About/Haqqinda';
import Dekor from './Components/About/Dekor';
import Catdirilma from './Components/Delivery/Catdirilma';
import MyMap from './Components/Map/MyMap';
import Status from './Components/Status/Status';
import CategoryPage from './Components/Guller/CategoryPage';
import DiscountPage from './Components/Header/DiscountPage';
import Favorites from './Components/Favorites/Favorites';
import CartModal from './Components/Səbət/CartModal';
import AdminPanel from './Components/Admin/AdminPanel';
import BuketYarat from './Components/Buket/BuketYarat';
import ChatBot from './Components/Chatbot/ChatBot';
import ErrorPage from './Components/Error/ErrorPage';

function App() {
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // FAVORİTLƏR
  const toggleFavorite = (product) => {
    if (favorites.find((f) => f.id === product.id)) {
      setFavorites(favorites.filter((f) => f.id !== product.id));
    } else {
      setFavorites([...favorites, product]);
    }
  };

  // SƏBƏTƏ ƏLAVƏ ET
  const toggleCart = (product) => {
    const existing = cart.find((c) => c.id === product.id);
    if (existing) {
      setCart(
        cart.map((c) =>
          c.id === product.id ? { ...c, quantity: c.quantity + 1 } : c
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // SAYI ARTIR / AZALT
  const updateQuantity = (id, amount) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity + amount) }
            : item
        )
        .filter((item) => item.quantity > 0) // quantity 0 olsa silinsin
    );
  };

  // MƏHSULU SİL
  const removeFromCart = (product) => {
    setCart((prev) => prev.filter((item) => item.id !== product.id));
  };

  return (
    <>
      <Header cart={cart} setShowCart={setShowCart} />

      <Routes>
        {/* Main-ə props ötürürük */}
        <Route
          path="/"
          element={
            <Main
              toggleFavorite={toggleFavorite}
              toggleCart={toggleCart}
              favorites={favorites}
              cart={cart}
            />
          }
        />

        <Route path="/haqqinda" element={<Haqqinda />} />
        <Route path="/dekor" element={<Dekor />} />
        <Route path="/catdirilma" element={<Catdirilma />} />
        <Route path="/map" element={<MyMap />} />
        <Route path="/status" element={<Status />} />
        {/* Bu aşağıdakı bütün mövcud olmayan yollar üçün 404 səhifəsini göstərir */}
        <Route path="*" element={<ErrorPage />} />

        <Route
          path="/category/:name"
          element={
            <CategoryPage
              toggleFavorite={toggleFavorite}
              toggleCart={toggleCart}
              favorites={favorites}
              cart={cart}
            />
          }
        />

        <Route
          path="/buket-yarat"
          element={<BuketYarat cart={cart} setCart={setCart} />}
        />
        <Route path="/discount"  element={<DiscountPage
      cart={cart}
      favorites={favorites}
      toggleCart={toggleCart}
      toggleFavorite={toggleFavorite}
    />
  }
/>
        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          }
        />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>

      {/* CartModal */}
      {showCart && (
        <CartModal
          cart={cart}
          setShowCart={setShowCart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
        />
      )}

      <Routes>
  {/* sənin olan route-lar */}
  <Route path="/chatbot" element={<ChatBot />} />
</Routes>

      <Footer />
    </>
  );
}

export default App;
