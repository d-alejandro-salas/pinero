// src/games/Game3.jsx

import { useState, useEffect, useRef } from 'react';
import CheckButton from '../components/atoms/CheckButton';
import ResultModal from '../components/molecules/ResultModal'; 
import eventosData from '../data/coriolano_events.json';

// ADAPTADOR DE DATOS: Preparamos la data para que Game3 y ResultModal convivan en paz
const DATOS_INICIALES = eventosData.map(ev => ({
  id: ev.id,
  fullEvent: ev.event, // Texto largo para arrastrar
  description: ev.character_focus, // Texto corto (Personajes) para que entre en la cajita del modal
  // Creamos un pergamino SVG al vuelo para engañar al Modal y que renderice una imagen
  src: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="%23111"/><text y="50" x="50" font-size="50" text-anchor="middle" dominant-baseline="central">📜</text></svg>',
  source: ev.source
}));

export default function Game3({ onBack }) {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('idle'); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const dragItemIndex = useRef(null);
  const dragOverItemIndex = useRef(null);

  useEffect(() => {
    if (DATOS_INICIALES.length > 0) {
      // Mezclamos los eventos cronológicos
      const desordenados = [...DATOS_INICIALES].sort(() => Math.random() - 0.5);
      setItems(desordenados);
    }
  }, []);

  const handleDragStart = (index) => { dragItemIndex.current = index; };
  const handleDragEnter = (index) => { dragOverItemIndex.current = index; };

  // ========================================================
  // NUEVA LÓGICA DE DRAG & DROP: Insertar y Desplazar
  // ========================================================
  const handleDragEnd = () => {
    if (dragItemIndex.current === null || dragOverItemIndex.current === null) return;

    let nuevosItems = [...items];
    const dragIdx = dragItemIndex.current;
    const dropIdx = dragOverItemIndex.current;

    if (dragIdx !== dropIdx) {
      // 1. Extraemos (recortamos) el elemento de su posición original
      const [arrastrado] = nuevosItems.splice(dragIdx, 1);
      
      // 2. Lo insertamos en la nueva posición (esto empuja a los demás automáticamente)
      nuevosItems.splice(dropIdx, 0, arrastrado);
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
      <h2>Textos Desgarrados</h2>
      <p>
        El tiempo se ha quebrado. Arrastrá los eventos para reconstruir la cronología de <i>Coriolano</i>.
      </p>
      
      <ResultModal 
        isOpen={isModalOpen} 
        status={status} 
        correctOrder={DATOS_INICIALES}
        userOrder={items}              
        onClose={onBack}               
      />

      {/* Como son 12 eventos de texto, le damos un scroll interno solo a esta lista, 
          así mantenemos bloqueada la pantalla general. */}
      <div 
        style={{ 
          flexGrow: 1, 
          width: '100%', 
          maxWidth: '800px', 
          overflowY: 'auto', 
          padding: '10px',
          marginTop: '1vh'
        }}
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            draggable={status !== 'correct'}
            onDragStart={() => handleDragStart(index)}
            onDragEnter={() => handleDragEnter(index)}
            onDragEnd={handleDragEnd}
            onDragOver={(e) => e.preventDefault()}
            style={{
              background: 'rgba(10, 10, 10, 0.8)',
              border: '1px solid #8a0303',
              borderRadius: '6px',
              padding: '12px 20px',
              marginBottom: '10px',
              cursor: status === 'correct' ? 'default' : 'grab',
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.5)',
              transition: 'transform 0.2s',
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            {/* Ícono decorativo izquierdo */}
            <div style={{ fontSize: '24px', opacity: 0.8 }}>📜</div>
            
            {/* Texto del evento */}
            <div style={{ textAlign: 'left', flex: 1 }}>
              <div style={{ color: '#e0e0e0', fontSize: '15px', lineHeight: '1.4' }}>
                {item.fullEvent}
              </div>
              <div style={{ color: '#8a0303', fontSize: '12px', marginTop: '6px', fontWeight: 'bold', fontFamily: "'Creepster', cursive", letterSpacing: '1px' }}>
                {item.source}
              </div>
            </div>
            
            {/* Ícono de orden (agarre) */}
            <div style={{ color: '#444', fontSize: '20px', cursor: 'grab' }}>↕</div>
          </div>
        ))}
      </div>

      <div>
        <CheckButton onClick={comprobarRespuesta} disabled={status === 'correct' || items.length === 0} />
      </div>
    </div>
  );
}