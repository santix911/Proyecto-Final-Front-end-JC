import React from 'react';
import './TarjetaJuego.css';

function TarjetaJuego({ juego, onEliminar, onToggleCompletado, onVerDetalles, onEditar }) {
  return (
    <div className="juego-card">
      <div className="juego-imagen">
        <img src={juego.imagenPortada} alt={juego.titulo} />
        {juego.completado && (
          <span className="badge-completado">✅ Completado</span>
        )}
      </div>

      <div className="juego-info">
        <h3>{juego.titulo}</h3>
        <p className="juego-desarrollador">{juego.desarrollador}</p>

        <div className="juego-detalles">
          <span className="badge">{juego.genero}</span>
          <span className="badge">{juego.plataforma}</span>
          <span className="badge">{juego.añoLanzamiento}</span>
        </div>

        <p className="juego-descripcion">{juego.descripcion}</p>

        <div className="juego-acciones">
          <button 
            className="btn-ver" 
            onClick={() => onVerDetalles(juego)}
            title="Ver detalles"
          >
            👁️ Ver
          </button>
          <button 
            className="btn-editar" 
            onClick={() => onEditar(juego)}
            title="Editar juego"
          >
            ✏️
          </button>
          <button 
            className="btn-completado" 
            onClick={() => onToggleCompletado(juego._id)}
            title={juego.completado ? "Marcar como no completado" : "Marcar como completado"}
          >
            {juego.completado ? '✅' : '⬜'}
          </button>
          <button 
            className="btn-eliminar" 
            onClick={() => onEliminar(juego._id)}
            title="Eliminar juego"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}

export default TarjetaJuego;