import React, { useState } from 'react';
import './Haqqinda.css';
import decorData from "../alldata/dekorData";
import { Link } from 'react-router-dom';

function Haqqinda() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDecor, setSelectedDecor] = useState(null);

  const openModal = (item) => {
    setSelectedDecor(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedDecor(null);
  };

  return (
    <div className="haqqinda-page">
      <section className="intro">
        <h1>Xidmətlər</h1>
      </section>

      <section className="services container">
        <h2>Təklif olunan xidmətlər:</h2>
        <p>Hər bir şənlik yaxud tədbir özünəməxsus atmosferi və məkanın eksklüziv dekorasiyası sayəsində xüsusi ola bilər.</p>
        <p>"Ağ Çiçəyim"-in geniş çeşidli məhsulları, bəzək əşyaları, aksessuarları, hədiyyələrı və orijinal dizayn təklifləri, sizin və sevdiklərinizin önəmli anlarını unudulmaz edəcək.</p>
        <p>Biz fərqli materiallardan hazırlanmış hər növ müasir dekorlar təqdim etməyə hazırıq.</p>
      </section>

      <section className="event-decor container">
        <div className="event-types">
          <h3>Təşkil etdiyimiz əsas tədbir növləri:</h3>
          <ul>
            <li>Toy salonunun bəzədilməsi</li>
            <li>Yubileylər, ad günləri</li>
            <li>Uşaq tədbirləri</li>
            <li>Korporativ</li>
            <li>Yeni il və digər bayramlar</li>
            <li>Rəsmi tədbirlər</li>
            <li>Sərgilər, mağaza açılışları və s.</li>
          </ul>
        </div>

        <div className="decor-types">
          <h3>Əsas dekorasiya növləri:</h3>
          <ul>
            <li>Yeni il ağacları və bəzəkləri</li>
            <li>Şarlar ilə dizayn</li>
            <li>Arka</li>
            <li>Fotozona</li>
            <li>Ad günü bəzəkləri və digər dekorlar</li>
          </ul>
        </div>
      </section>

      {/* Naviqasiya linkləri */}
      <div className="page-links container">
        <Link to="/haqqinda" className="link-btn">Haqqında</Link>
        <Link to="/dekor" className="link-btn">Dekor</Link>
      </div>

      {/* Dekor gallery */}
      <section className="decor-gallery container">
        {decorData.map(item => (
          <div key={item.id} className="decor-card" onClick={() => openModal(item)}>
            <img src={item.img} alt={item.title} />
            <h4>{item.title}</h4>
          </div>
        ))}
      </section>

      {/* Modal */}
      {modalOpen && selectedDecor && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <img src={selectedDecor.img} alt={selectedDecor.title} />
            <h3>{selectedDecor.title}</h3>
            <p>{selectedDecor.description || "Əlavə məlumat mövcud deyil."}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Haqqinda;
