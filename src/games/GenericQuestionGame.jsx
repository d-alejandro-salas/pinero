// src/games/GenericQuestionGame.jsx

import { useState } from 'react';
import CheckButton from '../components/atoms/CheckButton';
import ResultModalTrivia from '../components/molecules/ResultModalTrivia';
import questionsData from '../data/questions.json';

export default function GenericQuestionGame({ gameId, onBack }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [status, setStatus] = useState('idle');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const question = questionsData[0][gameId.toString()];

  const comprobarRespuesta = () => {
    if (!selectedOption) return;
    setStatus(selectedOption === question.correcta ? 'correct' : 'incorrect');
    setIsModalOpen(true);
  };

  if (!question) {
    return (
      <div className="game-container">
        <h2 className="game-title">Vaso vacío...</h2>
        <p className="warning-msg">La pregunta para el juego {gameId} aún no fue escrita en el tomo oscuro (questions.json).</p>
      </div>
    );
  }

  return (
    <div className="game-container">
      
      <h2 className="game-title">{question.eje}</h2>
      
      <div className="generic-situation-box">
        <p className="generic-situation-text">
          {question.situacion}
        </p>
      </div>

      {/* FILA DE INTERACCIÓN: Opciones a la izquierda, Botón de check a la derecha */}
      <div className="interaction-row">
        
        <div className="trivia-options-container">
          {question.opciones.map((opc) => (
            <div 
              key={opc.id}
              className={`trivia-option ${selectedOption === opc.id ? 'selected' : ''}`}
              onClick={() => setSelectedOption(opc.id)}
            >
              <strong className="trivia-option-id">{opc.id})</strong>
              {opc.texto}
            </div>
          ))}
        </div>

        <div>
          <CheckButton 
            onClick={comprobarRespuesta} 
            disabled={status === 'correct' || selectedOption === null} 
          />
        </div>

      </div>

      <ResultModalTrivia 
        isOpen={isModalOpen} 
        status={status} 
        questionData={question}
        userAnswer={selectedOption}
        onClose={onBack} // Único escape posible (del lado del profesor)
      />
    </div>
  );
}