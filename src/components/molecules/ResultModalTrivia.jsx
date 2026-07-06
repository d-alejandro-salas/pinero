// src/components/molecules/ResultModalTrivia.jsx
import React from 'react';
import ProfessorToken from '../atoms/ProfessorToken';

export default function ResultModalTrivia({ isOpen, status, questionData, userAnswer, onClose }) {
  if (!isOpen || !questionData) return null;

  const isCorrect = status === 'correct';

  return (
    <div className="modal-overlay">
      <div className={`modal-content ${isCorrect ? 'modal-win' : 'modal-error'}`} style={{ maxWidth: '800px' }}>
       <div className="modal-body">
          
          {isCorrect ? (
            <>
              <div style={{ fontSize: '80px', margin: '5px 0' }}>🤓</div>
              <h2>¡Felicitaciones! Se nota que has estudiado</h2>
            </>
          ) : (
            <>
              <div style={{ fontSize: '60px', margin: '5px 0' }}>💀</div>
              <h2 style={{ color: '#e74c3c' }}>¡INCORRECTO!</h2>
            </>
          )}

          <div style={{ marginTop: '20px', textAlign: 'left', background: 'rgba(0,0,0,0.6)', padding: '20px', borderRadius: '10px', border: '1px solid #4a0000' }}>
            <h3 style={{ color: '#e0e0e0', marginBottom: '10px', borderBottom: '1px solid #8a0303', paddingBottom: '10px' }}>
              {isCorrect ? '✅ Fundamento de la respuesta:' : '❌ La respuesta correcta era la opción ' + questionData.correcta + ':'}
            </h3>
            <p style={{ color: '#ccc', fontSize: '18px', lineHeight: '1.5' }}>
              {questionData.fundamento}
            </p>
          </div>

          {/* ZONA DEL PROFESOR */}
          <ProfessorToken isCorrect={isCorrect} onClose={onClose} />

        </div>
      </div>
    </div>
  );
}