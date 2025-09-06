import React from 'react';
import './Dekor.css';
import decorData from '../alldata/eventsData';
import { Link } from 'react-router-dom';

function Dekor() {
  return (
    <div className="dekor-page">

      

      <section className="intro">
        <h1>Dekor Xidmətləri</h1>
        
      </section>

      <section className="services container">
        <h2>Təklif olunan xidmətlər:</h2>
        <p>Hər bir şənlik yaxud tədbir özünəməxsus atmosferi və məkanın eksklüziv dekorasiyası sayəsində xüsusi ola bilər.</p>
        <p>"Ağ Çiçəyim"-in geniş çeşidli məhsulları, bəzək əşyaları, aksessuarları, hədiyyələrı və orijinal dizayn təklifləri ilə sizə xidmət göstərir.</p>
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

      <section className="events-gallery container">
        {decorData.map(item => (
          <div key={item.id} className="events-card">
            <img src={item.img} alt={item.title} />
            <h4>{item.title}</h4>
          </div>
        ))}
      </section>

    </div>
  )
}

export default Dekor;
