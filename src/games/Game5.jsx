// src/games/Game5.jsx
import { useState } from 'react';
import CheckButton from '../components/atoms/CheckButton';
import ResultModalTrivia from '../components/molecules/ResultModalTrivia';

// 1. Importación dinámica de todas las imágenes de la carpeta game5
// Agregamos 'PNG' en mayúscula por las dudas que tu compu lo lea así
const globImages = import.meta.glob('../assets/images/game5/*.{png,jpg,jpeg,webp,svg,PNG}', { eager: true });

// 2. Procesamiento de los nombres de los archivos
const DATOS_IMAGENES = Object.keys(globImages).map((path) => {
  const fileName = path.split('/').pop();
  
  // Extraemos el número con el que empieza el archivo (1, 2, 3 o 4)
  const matchNum = fileName.match(/^(\d+)/);
  const id = matchNum ? parseInt(matchNum[1], 10) : 999;

  // Sabemos que la correcta es la 3
  const isCorrect = id === 3;

  // Extraemos la descripción del error (todo lo que está después del guion y antes del .PNG)
  let reason = "Formato perfecto.";
  if (!isCorrect) {
    const reasonMatch = fileName.match(/^\d+\s*-\s*(.*)\.[a-zA-Z]+$/);
    if (reasonMatch) {
      reason = reasonMatch[1];
    }
  }

  return {
    id,
    url: globImages[path].default || globImages[path],
    isCorrect,
    reason,
    fileName
  };
}).sort((a, b) => a.id - b.id); // ESTO GARANTIZA QUE NUNCA SE DESORDENEN (1, 2, 3, 4)


export default function Game5({ onBack }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [status, setStatus] = useState('idle');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [zoomedImage, setZoomedImage] = useState(null);

  const comprobarRespuesta = () => {
    if (!selectedOption) return;
    setStatus(selectedOption.isCorrect ? 'correct' : 'incorrect');
    setIsModalOpen(true);
  };

  // Preparamos los datos que le vamos a mandar al modal de la trivia
  // Si se equivoca, le inyectamos la razón exacta que extrajimos del nombre del archivo
  const questionData = {
    correcta: "Opción 3",
    fundamento: selectedOption?.isCorrect 
      ? "¡Exacto! Esta es la única imagen que respeta a la perfección todas las normas de formato en el texto."
      : `El texto que elegiste (Opción ${selectedOption?.id}) tiene un error: ${selectedOption?.reason}`
  };

  return (
    <div className="game-container">
      <button className="back-btn" onClick={onBack}>⬅ Abandonar la sala</button>
      
      <h2>Anomalías en el Texto</h2>
      <p style={{ marginBottom: '30px', fontSize: '18px' }}>
        A continuación hay 4 imágenes de un texto escrito en Word. Sólo 1 es correcta. Seleccionala. 
        Luego de oprimir el botón, te dirá si acertaste o te explicará el motivo por el cual elegiste mal.
      </p>

      {/* GRILLA DE 4 IMÁGENES */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        width: '100%',
        marginBottom: '30px'
      }}>
        {DATOS_IMAGENES.length === 0 ? (
          <p className="warning-msg">⚠️ No se encontraron imágenes en src/assets/images/game5/</p>
        ) : (
          DATOS_IMAGENES.map((opt) => {
            const isSelected = selectedOption?.id === opt.id;
            
            return (
              <div 
                key={opt.id}
                onClick={() => setSelectedOption(opt)}
                style={{
                  position: 'relative',
                  border: isSelected ? '4px solid #8a0303' : '2px solid #333',
                  borderRadius: '8px',
                  padding: '5px',
                  background: isSelected ? 'rgba(138, 3, 3, 0.2)' : '#111',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: isSelected ? '0 0 15px rgba(138, 3, 3, 0.6)' : 'none',
                  transform: isSelected ? 'scale(1.02)' : 'scale(1)'
                }}
              >
                {/* Etiqueta del número de opción */}
                <div style={{
                  position: 'absolute', top: '-15px', left: '-15px',
                  background: isSelected ? '#8a0303' : '#333',
                  color: 'white', fontWeight: 'bold', width: '35px', height: '35px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  borderRadius: '50%', border: '2px solid #000', zIndex: 5
                }}>
                  {opt.id}
                </div>

                {/* Imagen (click para seleccionar) */}
                <img 
                  src={opt.url} 
                  alt={`Opción ${opt.id}`} 
                  style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px' }}
                />

                {/* Botón Lupa (para hacer zoom sin seleccionar obligatoriamente) */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation(); // Evita que al hacer click en la lupa se seleccione la opción
                    setZoomedImage(opt.url);
                  }}
                  title="Ampliar imagen"
                  style={{
                    position: 'absolute', bottom: '10px', right: '10px',
                    background: 'rgba(0,0,0,0.8)', border: '1px solid #555',
                    borderRadius: '50%', padding: '8px', cursor: 'zoom-in',
                    color: 'white', fontSize: '16px', display: 'flex'
                  }}
                >
                  🔍
                </button>
              </div>
            );
          })
        )}
      </div>

      <div>
        <CheckButton 
          onClick={comprobarRespuesta} 
          disabled={status === 'correct' || !selectedOption} 
        />
      </div>

      {/* MODAL DE RESULTADO */}
      <ResultModalTrivia 
        isOpen={isModalOpen} 
        status={status} 
        questionData={questionData}
        userAnswer={selectedOption}
        onClose={onBack} 
      />

      {/* OVERLAY DEL ZOOM PANTALLA COMPLETA */}
      {zoomedImage && (
        <div 
          onClick={() => setZoomedImage(null)}
          style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.95)', zIndex: 9999,
            display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'zoom-out'
          }}
        >
          <img 
            src={zoomedImage} 
            alt="Ampliación" 
            style={{ maxWidth: '95%', maxHeight: '95%', border: '2px solid #8a0303', borderRadius: '8px' }} 
          />
        </div>
      )}
    </div>
  );
}