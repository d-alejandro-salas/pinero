// src/App.jsx
import { useState } from 'react';
import MainMenu from './components/MainMenu';
import Game1 from './games/Game1';
import Game3 from './games/Game3';
import Game5 from './games/Game5';
import GenericQuestionGame from './games/GenericQuestionGame'; 

function App() {
  const [currentGame, setCurrentGame] = useState(null);
  
  // Estados para el token de rescate global
  const [resetToken, setResetToken] = useState('');
  const [resetError, setResetError] = useState('');

  // Lógica para saber qué componente renderizar
  const renderGame = () => {
    if (currentGame === null) {
      return <MainMenu onSelectGame={setCurrentGame} />;
    }

    if (currentGame === 1) {
      return <Game1 onBack={() => setCurrentGame(null)} />;
    }
    
    // ACÁ AGREGAMOS LA CONDICIÓN PARA EL GAME 3
    if (currentGame === 3) {
      return <Game3 onBack={() => setCurrentGame(null)} />;
    }

    // ACÁ FALTABA LA CONDICIÓN PARA EL GAME 5 👇
    if (currentGame === 5) {
      return <Game5 onBack={() => setCurrentGame(null)} />;
    }

    if (currentGame % 2 === 0) {
      return <GenericQuestionGame gameId={currentGame} onBack={() => setCurrentGame(null)} />;
    }

    return (
      <div className="game-container">
        <button className="back-btn" onClick={() => setCurrentGame(null)}>⬅ Volver</button>
        <h2>Juego en construcción 💀</h2>
        <p>Los fantasmas todavía están trabajando en este nivel...</p>
      </div>
    );
  };

  // Función maestra de reseteo global
  const handleMasterReset = () => {
    const fechaActual = new Date();
    const minutoActual = fechaActual.getMinutes();
    const minutoFormateado = minutoActual.toString().padStart(2, '0');
    const tokenMaestro = `0${minutoFormateado}0`;

    if (resetToken === tokenMaestro) {
      setResetError('');
      setResetToken('');
      sessionStorage.clear();
      window.location.reload(); 
    } else {
      setResetError('Token inválido');
      // Borra el mensaje de error después de 3 segundos para que no quede manchada la pantalla
      setTimeout(() => setResetError(''), 3000); 
    }
  };

  return (
    <>
      <div className="app-container">
        {renderGame()}
      </div>

      {/* ========================================== */}
      {/* ZONA DE RESCATE GLOBAL DEL PROFESOR        */}
      {/* ========================================== */}
      <div style={{ 
        position: 'fixed', 
        bottom: '10px', 
        right: '10px', 
        zIndex: 9999, // Arriba de todo
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        opacity: 0.3, // Muy transparente para que los alumnos ni lo noten
        transition: 'opacity 0.3s'
      }}
      onMouseEnter={(e) => e.currentTarget.style.opacity = '1'} // Se ilumina cuando pasas el mouse
      onMouseLeave={(e) => e.currentTarget.style.opacity = '0.3'}
      >
        {resetError && <span style={{ color: '#e74c3c', fontSize: '12px', fontWeight: 'bold', marginBottom: '5px' }}>{resetError}</span>}
        <div style={{ display: 'flex', gap: '5px' }}>
          <input 
            type="password" 
            value={resetToken}
            onChange={(e) => setResetToken(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleMasterReset()}
            placeholder="Rescate"
            style={{ 
              background: '#000', color: '#fff', border: '1px solid #333', 
              padding: '5px', borderRadius: '4px', width: '80px', 
              textAlign: 'center', fontSize: '12px' 
            }}
          />
          <button 
            onClick={handleMasterReset}
            style={{ 
              background: '#4a0000', color: 'white', border: '1px solid #8a0303', 
              padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' 
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </>
  );
}

export default App;