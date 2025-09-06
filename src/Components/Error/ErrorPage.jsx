import React from "react";
import { Link } from "react-router-dom";
import "./ErrorPage.css";


function ErrorPage() {
  return (
    <div className="error-page">
      <div className="error-content">
        <h1 className="error-code">404</h1>
        <p className="error-message">Ooops! Səhifə tapılmadı.</p>
        
        <Link to="/" className="home-btn">
          Əsas səhifəyə qayıt
        </Link>
      </div>
    </div>
  );
}

export default ErrorPage;
