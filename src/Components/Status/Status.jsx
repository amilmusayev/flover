import React, { useState } from 'react';
import { roseQuotes } from '../alldata/roseQuotes';
import './Status.css';

function Status() {
  const [quote, setQuote] = useState("");

  const generateQuote = () => {
    const randomIndex = Math.floor(Math.random() * roseQuotes.length);
    setQuote(roseQuotes[randomIndex]);
  };

  return (
    <div className="status-container">
      <h2>Gül Status Generator 🌹</h2>
      <p className="quote">{quote || "Düyməyə klikləyin!"}</p>
      <button onClick={generateQuote}>Yeni Status</button>
    </div>
  );
}

export default Status;
