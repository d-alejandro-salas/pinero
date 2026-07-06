// src/components/atoms/ProfessorToken.jsx
import React, { useState } from 'react';

export default function ProfessorToken({ isCorrect, onClose }) {
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleUnlock = () => {
    const fechaActual = new Date();
    const minutoActual = fechaActual.getMinutes(); 
    const minutoFormateado = minutoActual.toString().padStart(2, '0');
    
    const tokenNormal = minutoActual.toString(); 
    const tokenMaestro = `0${minutoFormateado}0`; 

    // 1. CASO NORMAL
    if (password === tokenNormal || parseInt(password, 10) === minutoActual) {
      setErrorMsg('');
      setPassword('');
      
      const playingNum = sessionStorage.getItem('currentPlayingNum');
      if (playingNum) {
        const results = JSON.parse(sessionStorage.getItem('gameResults') || '{}');
        results[playingNum] = isCorrect ? 'correct' : 'incorrect';
        sessionStorage.setItem('gameResults', JSON.stringify(results));
      }
      onClose(); 
    } 
    // 2. CASO MAESTRO
    else if (password === tokenMaestro) {
      setErrorMsg('');
      setPassword('');
      sessionStorage.clear();
      window.location.reload(); 
    } 
    // 3. CASO ERROR
    else {
      setErrorMsg('Acceso denegado. El token no coincide.');
    }
  };

  // Función para detectar si se apretó "Enter"
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleUnlock();
    }
  };

  return (
    <div style={{ marginTop: '30px', borderTop: '2px dashed #4a0000', paddingTop: '20px' }}>
      <h4 style={{ color: '#aaa', marginBottom: '10px', fontFamily: "'Segoe UI', sans-serif" }}>🔒 Zona del Profesor:</h4>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
        <input 
          type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Token temporal"
          style={{ 
            padding: '10px', borderRadius: '6px', border: '1px solid #8a0303', 
            background: '#222', color: 'white', width: '150px', textAlign: 'center', fontSize: '18px'
          }}
        />
        <button 
          onClick={handleUnlock}
          style={{ 
            padding: '10px 20px', background: '#8a0303', color: 'white', border: 'none', 
            borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', fontFamily: "'Creepster', cursive"
          }}
        >
          Avanzar
        </button>
      </div>
      {errorMsg && <p style={{ color: '#e74c3c', fontSize: '14px', marginTop: '10px', fontWeight: 'bold' }}>{errorMsg}</p>}
    </div>
  );
}