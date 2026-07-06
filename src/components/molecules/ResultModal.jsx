// src/components/molecules/ResultModal.jsx
import React from 'react';
import ProfessorToken from '../atoms/ProfessorToken';

export default function ResultModal({ isOpen, status, correctOrder, userOrder, onClose }) {
  if (!isOpen) return null;

  const isCorrect = status === 'correct';

  return (
    <div className="modal-overlay">
      <div 
        className={`modal-content ${isCorrect ? 'modal-win' : 'modal-error'}`} 
        style={{ maxWidth: isCorrect ? '500px' : '900px', maxHeight: '90vh', overflowY: 'auto' }}
      >
        <div className="modal-body">
          {/* ========================================== */}
          {/* CONTENIDO DEL RESULTADO */}
          {/* ========================================== */}
          {isCorrect ? (
            <>
              <div style={{ fontSize: '100px', margin: '10px 0' }}>🤓</div>
              <h2>¡Felicitaciones! Se nota que has estudiado</h2>
            </>
          ) : (
            <>
              <div style={{ fontSize: '60px', margin: '5px 0' }}>💀</div>
              <h2 style={{ color: '#e74c3c' }}>¡INCORRECTO!</h2>
              
              <div style={{ 
                marginTop: '20px', textAlign: 'center', background: 'rgba(0,0,0,0.6)', 
                padding: '20px', borderRadius: '10px', border: '1px solid #4a0000'
              }}>
                <h3 style={{ color: '#e0e0e0', marginBottom: '15px', borderBottom: '1px solid #8a0303', paddingBottom: '10px' }}>Tu respuesta:</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '15px', marginBottom: '30px' }}>
                  {userOrder && userOrder.map((item, index) => {
                    const acerto = item.id === index + 1;
                    return (
                      <div key={item.id} style={{ 
                        width: '110px', background: '#111', border: `2px solid ${acerto ? '#2ecc71' : '#e74c3c'}`,
                        borderRadius: '8px', padding: '6px', display: 'flex', flexDirection: 'column', 
                        alignItems: 'center', position: 'relative',
                        boxShadow: `0 4px 10px ${acerto ? 'rgba(46, 204, 113, 0.3)' : 'rgba(231, 76, 60, 0.3)'}`
                      }}>
                        <span style={{ position: 'absolute', top: '-15px', right: '-15px', background: acerto ? '#2ecc71' : '#e74c3c', color: 'white', borderRadius: '50%', width: '35px', height: '35px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', border: '2px solid #000', fontSize: '18px', zIndex: 2 }}>
                          {acerto ? '✅' : '❌'}
                        </span>
                        <img src={item.src} alt={item.description} style={{ width: '100%', height: '70px', objectFit: 'contain', borderRadius: '4px' }} />
                        <div style={{ marginTop: '8px', color: '#ccc', fontSize: '10px', textAlign: 'center', lineHeight: '1.2' }}>{item.description}</div>
                      </div>
                    );
                  })}
                </div>

                <h3 style={{ color: '#e0e0e0', marginBottom: '15px', borderBottom: '1px solid #8a0303', paddingBottom: '10px' }}>La línea temporal correcta era:</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '15px' }}>
                  {correctOrder && correctOrder.map((item, index) => (
                    <div key={item.id} style={{ width: '110px', background: '#111', border: '1px dashed #8a0303', borderRadius: '8px', padding: '6px', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
                      <span style={{ position: 'absolute', top: '-10px', left: '-10px', background: '#8a0303', color: 'white', borderRadius: '50%', width: '25px', height: '25px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', border: '2px solid #000', fontSize: '12px', zIndex: 2 }}>{index + 1}</span>
                      <img src={item.src} alt={item.description} style={{ width: '100%', height: '70px', objectFit: 'contain', borderRadius: '4px' }} />
                      <div style={{ marginTop: '8px', color: '#ccc', fontSize: '10px', textAlign: 'center', lineHeight: '1.2', background: 'rgba(138, 3, 3, 0.2)', padding: '4px', borderRadius: '4px', width: '100%' }}>{item.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ========================================== */}
          {/* ZONA DEL PROFESOR (Componente Importado) */}
          {/* ========================================== */}
          <ProfessorToken isCorrect={isCorrect} onClose={onClose} />
          
        </div>
      </div>
    </div>
  );
}