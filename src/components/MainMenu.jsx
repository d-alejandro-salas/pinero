// src/components/MainMenu.jsx
import { useMemo, useState } from 'react';

// Función auxiliar para mezclar arrays aleatoriamente
function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function MainMenu({ onSelectGame }) {
  const [gameResults] = useState(() => {
    const saved = sessionStorage.getItem('gameResults');
    return saved ? JSON.parse(saved) : {};
  });

  const gameMapping = useMemo(() => {
    const savedMapping = sessionStorage.getItem('gameMapping');
    if (savedMapping) return JSON.parse(savedMapping);

    const juegosImpares = shuffleArray([1, 3, 5, 7, 9, 11, 13, 15]);
    const juegosPares = shuffleArray([2, 4, 6, 8, 10, 12, 14]);
    
    const mapping = {};
    let oddIndex = 0;
    let evenIndex = 0;

    for (let i = 1; i <= 15; i++) {
      if (i % 2 !== 0) mapping[i] = juegosImpares[oddIndex++]; 
      else mapping[i] = juegosPares[evenIndex++]; 
    }
    
    sessionStorage.setItem('gameMapping', JSON.stringify(mapping));
    return mapping;
  }, []);

  const options = Array.from({ length: 15 }, (_, i) => i + 1);

  const completedCategories = useMemo(() => {
    const categories = { odd: false, even: false };
    Object.keys(gameResults).forEach(numStr => {
      const num = parseInt(numStr, 10);
      if (num % 2 !== 0) categories.odd = true;
      else categories.even = true;
    });
    return categories;
  }, [gameResults]);

  const handleGameClick = (internalGameId, num) => {
    sessionStorage.setItem('currentPlayingNum', num.toString());
    onSelectGame(internalGameId);
  };

  return (
    <div>
      <h1>🎮 Portal de Preguntas</h1>
      <p>Deben contestar <b>UNA pregunta Fácil y UNA Difícil</b>. <br/> ¡Ponte nervioso, te espera el sufrimiento! MUA JA JA JA.</p>
      
      <div className="menu-grid">
        {options.map((num) => {
          const internalGameId = gameMapping[num];
          const esDificil = num % 2 !== 0;
          const categoryType = esDificil ? 'odd' : 'even';
          
          const myResult = gameResults[num]; 
          const isCategoryBlocked = completedCategories[categoryType];
          const imparesHabilitados = [1, 3, 5]; 
          
          // Bloqueamos SÓLO si es impar y NO está en la lista de habilitados
          const isLockedByConstruction = internalGameId % 2 !== 0 && !imparesHabilitados.includes(internalGameId);
          
          const isButtonDisabled = isLockedByConstruction || isCategoryBlocked;
          
          let statusText = esDificil ? '💀 Difícil' : '🤓 Fácil';
          let statusColor = esDificil ? '#ff7675' : '#74b9ff';
          let btnOpacity = 1;
          let btnBorder = '';

          if (myResult === 'correct') {
            statusText = '✅ Correcta';
            statusColor = '#2ecc71';
            btnBorder = '2px solid #2ecc71'; 
          } else if (myResult === 'incorrect') {
            statusText = '❌ Incorrecta';
            statusColor = '#e74c3c';
            btnBorder = '2px solid #e74c3c'; 
          } else if (isCategoryBlocked) {
            statusText = '🚫 Bloqueada';
            statusColor = '#555';
            btnOpacity = 0.3; 
            btnBorder = '1px solid #333';
          }

          return (
            <button 
              key={num} 
              className="menu-btn"
              onClick={() => handleGameClick(internalGameId, num)}
              disabled={isButtonDisabled}
              style={{
                opacity: btnOpacity,
                border: btnBorder
              }}
            >
              Pregunta {num}
              <div style={{ fontSize: '14px', marginTop: '5px', color: statusColor, fontWeight: 'bold' }}>
                {statusText}
              </div>
              
              {/* Le mostramos el candadito sólo a los impares que no son el 1 */}
              {isLockedByConstruction && !isCategoryBlocked && !myResult && ' 🔒'}
            </button>
          );
        })}
      </div>
    </div>
  );
}