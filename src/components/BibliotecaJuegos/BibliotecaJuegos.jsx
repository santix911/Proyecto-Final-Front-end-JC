import React, { useState } from 'react';
import { juegosMock } from '../../utils/mockData';
import { GENEROS, PLATAFORMAS } from '../../utils/constants';
import './BibliotecaJuegos.css';

function BibliotecaJuegos() {
  const [juegos, setJuegos] = useState(juegosMock);
  const [busqueda, setBusqueda] = useState('');
  const [filtroGenero, setFiltroGenero] = useState('');
  const [filtroPlataforma, setFiltroPlataforma] = useState('');
  const [mostrarModal, setMostrarModal] = useState(false);

  const juegosFiltrados = juegos.filter(juego => {
    const cumpleBusqueda = juego.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
                           juego.desarrollador?.toLowerCase().includes(busqueda.toLowerCase());

    const cumpleGenero = !filtroGenero || juego.genero === filtroGenero;
    const cumplePlataforma = !filtroPlataforma || juego.plataforma === filtroPlataforma;
    
    return cumpleBusqueda && cumpleGenero && cumplePlataforma;
  });

  const limpiarFiltros = () => {
    setBusqueda('');
    setFiltroGenero('');
    setFiltroPlataforma('');
  };

  return (
    <div className="biblioteca-container">

      <div className="biblioteca-header">
        <div className="header-info">
          <h2>📚 Mi Biblioteca</h2>
          <span className="contador-juegos">
            {juegosFiltrados.length} {juegosFiltrados.length === 1 ? 'juego' : 'juegos'}
          </span>
        </div>
        <button className="btn-primary" onClick={() => setMostrarModal(true)}>
          ➕ Agregar Juego
        </button>
      </div>


      <div className="filtros-container">
        <div className="filtro-busqueda">
          <input
            type="text"
            placeholder="🔍 Buscar por título o desarrollador..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="input-busqueda"
          />
        </div>

        <div className="filtros-selectores">
          <select 
            value={filtroGenero} 
            onChange={(e) => setFiltroGenero(e.target.value)}
            className="filtro-select"
          >
            <option value="">Todos los géneros</option>
            {GENEROS.map(genero => (
              <option key={genero} value={genero}>{genero}</option>
            ))}
          </select>

          <select 
            value={filtroPlataforma} 
            onChange={(e) => setFiltroPlataforma(e.target.value)}
            className="filtro-select"
          >
            <option value="">Todas las plataformas</option>
            {PLATAFORMAS.map(plataforma => (
              <option key={plataforma} value={plataforma}>{plataforma}</option>
            ))}
          </select>

          {(busqueda || filtroGenero || filtroPlataforma) && (
            <button onClick={limpiarFiltros} className="btn-limpiar">
              ✖️ Limpiar filtros
            </button>
          )}
        </div>
      </div>


      {juegosFiltrados.length > 0 ? (
        <div className="juegos-grid">
          {juegosFiltrados.map(juego => (
            <div key={juego._id} className="juego-card">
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
                  <button className="btn-ver">👁️ Ver</button>
                  <button className="btn-editar">✏️ Editar</button>
                  <button className="btn-eliminar">🗑️</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="sin-resultados">
          <h3>😕 No se encontraron juegos</h3>
          <p>Intenta con otros filtros o agrega nuevos juegos a tu biblioteca</p>
        </div>
      )}


      {mostrarModal && (
        <div className="modal-overlay" onClick={() => setMostrarModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Agregar Nuevo Juego</h2>
            <button className="btn-secondary" onClick={() => setMostrarModal(false)}>
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );

}

export default BibliotecaJuegos;