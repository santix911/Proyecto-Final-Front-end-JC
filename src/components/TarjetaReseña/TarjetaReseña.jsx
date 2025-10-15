import React from 'react';
import './TarjetaReseña.css';

function TarjetaReseña({ reseña, juego, onEditar, onEliminar }) {
  const renderEstrellas = (puntuacion) => {
    return [...Array(5)].map((_, index) => (
      <span key={index} className="estrella">
        {index < puntuacion ? '⭐' : '☆'}
      </span>
    ));
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getColorDificultad = (dificultad) => {
    switch(dificultad) {
      case 'Fácil': return '#22c55e';
      case 'Normal': return '#f59e0b';
      case 'Difícil': return '#ef4444';
      default: return '#6366f1';
    }
  };

  return (
    <div className="reseña-card">
      <div className="reseña-header">
        <div className="reseña-juego-info">
          <h3>{juego?.titulo || 'Juego no encontrado'}</h3>
          <div className="reseña-puntuacion">
            {renderEstrellas(reseña.puntuacion)}
            <span className="puntuacion-numero">{reseña.puntuacion}/5</span>
          </div>
        </div>
        <div className="reseña-acciones">
          <button 
            className="btn-editar-reseña" 
            onClick={() => onEditar(reseña)}
            title="Editar reseña"
          >
            ✏️
          </button>
          <button 
            className="btn-eliminar-reseña" 
            onClick={() => onEliminar(reseña._id)}
            title="Eliminar reseña"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="reseña-contenido">
        <p className="reseña-texto">{reseña.textoReseña}</p>
      </div>

      <div className="reseña-metadatos">
        {reseña.horasJugadas > 0 && (
          <span className="metadato">
            ⏱️ {reseña.horasJugadas} horas jugadas
          </span>
        )}
        {reseña.dificultad && (
          <span 
            className="metadato dificultad"
            style={{ backgroundColor: getColorDificultad(reseña.dificultad) }}
          >
            {reseña.dificultad}
          </span>
        )}
        {reseña.recomendaria !== undefined && (
          <span className={`metadato recomendacion ${reseña.recomendaria ? 'positiva' : 'negativa'}`}>
            {reseña.recomendaria ? '👍 Recomendado' : '👎 No recomendado'}
          </span>
        )}
      </div>

      <div className="reseña-footer">
        <span className="reseña-fecha">📅 {formatearFecha(reseña.fechaCreacion)}</span>
        {reseña.fechaActualizacion && 
         new Date(reseña.fechaActualizacion).getTime() !== new Date(reseña.fechaCreacion).getTime() && (
          <span className="reseña-editado">(Editado)</span>
        )}
      </div>
    </div>
  );
}

export default TarjetaReseña;