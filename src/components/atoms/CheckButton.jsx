// src/components/atoms/CheckButton.jsx
import React from 'react';

export default function CheckButton({ onClick, disabled }) {
  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className="check-btn"
    >
      Comprobar respuesta
    </button>
  );
}

