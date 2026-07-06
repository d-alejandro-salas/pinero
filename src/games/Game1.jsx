// src/games/Game1.jsx
import { useState, useEffect, useRef } from 'react';
import CheckButton from '../components/atoms/CheckButton';
import ResultModal from '../components/molecules/ResultModal'; 

const modulosImagenes = import.meta.glob('../assets/images/game1/*.{png,jpg,jpeg,webp,svg}', { eager: true });

// 1. EXTRACCIÓN DE DATOS: Sacamos la descripción del nombre del archivo
const DATOS_INICIALES = Object.keys(modulosImagenes).map((path) => {
  const nombreArchivo = path.split('/').pop();
  
  const numerosEnNombre = nombreArchivo.match(/\d+/);
  const idCorrecto = numerosEnNombre ? parseInt(numerosEnNombre[0], 10) : 999;

  const descripcionLimpia = nombreArchivo
    .replace(/^\d+\s*-\s*/, '') 
    .replace(/\.[^/.]+$/, '');  

  return {
    id: idCorrecto,
    src: modulosImagenes[path].default || modulosImagenes[path],
    content: `Imagen ${idCorrecto}`,
    description: descripcionLimpia 
  };
}).sort((a, b) => a.id - b.id);


export default function Game1({ onBack }) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('idle'); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // ESTADO PARA LA AYUDA
  const [revealedHelpId, setRevealedHelpId] = useState(null);

  // NUEVO ESTADO PARA EL ZOOM: Guarda la URL de la imagen clickeada (o null si no hay ninguna)
  const [zoomedImage, setZoomedImage] = useState(null);
  
  const dragItemIndex = useRef(null);
  const dragOverItemIndex = useRef(null);

  useEffect(() => {
    if (DATOS_INICIALES.length > 0) {
      const desordenados = [...DATOS_INICIALES].sort(() => Math.random() - 0.5);
      setItems(desordenados);
    }
  }, []);

  const handleDragStart = (index) => { dragItemIndex.current = index; };
  const handleDragEnter = (index) => { dragOverItemIndex.current = index; };

  // LÓGICA DE DRAG & DROP: Intercambio (Swap)
  const handleDragEnd = () => {
    if (dragItemIndex.current === null || dragOverItemIndex.current === null) return;

    let nuevosItems = [...items];
    const dragIdx = dragItemIndex.current;
    const dropIdx = dragOverItemIndex.current;

    if (dragIdx !== dropIdx) {
      const imagenArrastrada = nuevosItems[dragIdx];
      nuevosItems[dragIdx] = nuevosItems[dropIdx];
      nuevosItems[dropIdx] = imagenArrastrada;
    }
    
    dragItemIndex.current = null;
    dragOverItemIndex.current = null;
    setItems(nuevosItems);

    if (status === 'incorrect') {
      setStatus('idle');
    }
  };

  const comprobarRespuesta = () => {
    const todoOrdenado = items.every((item, index) => item.id === index + 1);
    setStatus(todoOrdenado ? 'correct' : 'incorrect');
    setIsModalOpen(true); 
  };

  return (
    <div className="game-container">
      <h2>Cronología del Terror</h2>
      <p>
        Arrastrá, soltá y ordená cronológicamente las imágenes en base a la obra <i>Corioliano</i>.
        <br />
        <span role="img" aria-label="gota de sangre">🩸</span> Solo podés pedir piedad/ayuda para UNA ÚNICA imagen.
      </p>
      
      <ResultModal 
        isOpen={isModalOpen} 
        status={status} 
        correctOrder={DATOS_INICIALES} // Lo que era correcto
        userOrder={items}              // Lo que arrastró el alumno
        onClose={onBack}               // La función que vuelve a la sala
      />

      <div className="drag-list">
        {items.length === 0 ? (
          <p className="warning-msg">⚠️ No se encontraron imágenes en src/assets/images/game1/</p>
        ) : (
          items.map((item, index) => (
            <div key={item.id} style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
              
              <div
                className="drag-item"
                draggable={status !== 'correct'}
                onDragStart={() => handleDragStart(index)}
                onDragEnter={() => handleDragEnter(index)}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => e.preventDefault()}
                style={{ position: 'relative' }}
              >
                {/* CONTENEDOR DE LA IMAGEN CON EVENTO CLICK PARA EL ZOOM */}
                <div 
                  style={{ width: '100%', height: '100%', cursor: 'zoom-in' }} 
                  onClick={() => setZoomedImage(item.src)}
                  title="Hacé click para ver en tamaño original"
                >
                  <img src={item.src} alt={item.content} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  
                  {/* ICONO DE LUPA EN LA ESQUINA */}
                  <span style={{ 
                    position: 'absolute', top: '5px', right: '5px', 
                    background: 'rgba(0,0,0,0.6)', padding: '5px', 
                    borderRadius: '50%', fontSize: '14px', pointerEvents: 'none' 
                  }}>
                    🔍
                  </span>
                </div>
                
                {/* REVELACIÓN DE LA PISTA */}
                {revealedHelpId === item.id && (
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, width: '100%',
                    background: 'rgba(10, 10, 10, 0.95)', color: '#e0e0e0',
                    fontSize: '12px', padding: '8px 5px', textAlign: 'center',
                    borderBottomLeftRadius: '6px', borderBottomRightRadius: '6px',
                    borderTop: '1px solid #8a0303', lineHeight: '1.2', pointerEvents: 'none'
                  }}>
                    {item.description}
                  </div>
                )}
              </div>

              {/* BOTÓN DE AYUDA */}
              <button 
                onClick={() => setRevealedHelpId(item.id)} 
                disabled={revealedHelpId !== null || status === 'correct'}
                style={{
                  background: revealedHelpId === item.id ? '#8a0303' : (revealedHelpId !== null ? '#222' : '#4a0000'),
                  color: revealedHelpId !== null && revealedHelpId !== item.id ? '#555' : 'white',
                  border: revealedHelpId === item.id ? '1px solid #ff0000' : '1px solid #333',
                  padding: '6px 12px', borderRadius: '4px',
                  cursor: revealedHelpId !== null ? 'not-allowed' : 'pointer',
                  fontFamily: "'Creepster', sans-serif", fontSize: '16px',
                  letterSpacing: '1px', width: '100%', transition: '0.3s'
                }}
              >
                {revealedHelpId === item.id ? "🩸 Piedad concedida" : (revealedHelpId !== null ? "❌ Agotado" : "👁️ Pista")}
              </button>
            </div>
          ))
        )}
      </div>

      <div>
        <CheckButton onClick={comprobarRespuesta} disabled={status === 'correct' || items.length === 0} />
      </div>

      {/* ========================================================= */}
      {/* NUEVO: MODAL/OVERLAY A PANTALLA COMPLETA PARA EL ZOOM */}
      {/* ========================================================= */}
      {zoomedImage && (
        <div 
          onClick={() => setZoomedImage(null)} // Si hacés click en cualquier lado, se cierra
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.9)', // Fondo negro casi sólido
            zIndex: 9999, // Para que quede por encima de absolutamente todo
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'zoom-out' // Cursor de alejamiento
          }}
        >
          {/* Imagen en grande con un borde tenebroso */}
          <img 
            src={zoomedImage} 
            alt="Imagen Ampliada" 
            style={{ 
              maxWidth: '90%', 
              maxHeight: '90%', 
              border: '2px solid #8a0303', 
              boxShadow: '0 0 30px rgba(138, 3, 3, 0.8)',
              borderRadius: '8px'
            }} 
          />
          
          {/* Cruz para cerrar (opcional, ya que haciendo click en el fondo se cierra igual) */}
          <span style={{
            position: 'absolute',
            top: '20px',
            right: '40px',
            color: '#fff',
            fontSize: '40px',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}>
            &times;
          </span>
        </div>
      )}
    </div>
  );
}
