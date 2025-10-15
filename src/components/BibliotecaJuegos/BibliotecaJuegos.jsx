import React, { useState } from 'react';
import TarjetaJuego from '../TarjetaJuego/TarjetaJuego';
import FormularioJuego from '../FormularioJuego/FormularioJuego';
import { juegosMock } from '../../utils/mockData';
import { GENEROS, PLATAFORMAS } from '../../utils/constants';
import './BibliotecaJuegos.css';

function BibliotecaJuegos({ juegos: juegosProp, onActualizarJuegos }) {
  const [juegos, setJuegos] = useState(juegosProp || juegosMock);
  const [busqueda, setBusqueda] = useState('');
  const [filtroGenero, setFiltroGenero] = useState('');
  const [filtroPlataforma, setFiltroPlataforma] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [juegoAEditar, setJuegoAEditar] = useState(null);
  const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);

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

  const handleEliminar = (id) => {
    if (window.confirm('¿Estás seguro de eliminar este juego?')) {
      setJuegos(juegos.filter(juego => juego._id !== id));
    }
  };

  const handleToggleCompletado = (id) => {
    setJuegos(juegos.map(juego => 
      juego._id === id 
        ? { ...juego, completado: !juego.completado }
        : juego
    ));
  };

  const handleVerDetalles = (juego) => {
    setJuegoSeleccionado(juego);
  };

  const cerrarDetalles = () => {
    setJuegoSeleccionado(null);
  };

  const abrirFormularioAgregar = () => {
    setJuegoAEditar(null);
    setMostrarFormulario(true);
  };

  const abrirFormularioEditar = (juego) => {
    setJuegoAEditar(juego);
    setMostrarFormulario(true);
  };

  const handleGuardarJuego = (juegoData) => {
    if (juegoAEditar) {
      setJuegos(juegos.map(juego => 
        juego._id === juegoAEditar._id 
          ? { ...juegoData, _id: juegoAEditar._id }
          : juego
      ));
    } else {
      const nuevoJuego = {
        ...juegoData,
        _id: Date.now().toString(),
        fechaCreacion: new Date()
      };
      setJuegos([nuevoJuego, ...juegos]);
    }
    
    setMostrarFormulario(false);
    setJuegoAEditar(null);
  };

  const handleCancelarFormulario = () => {
    setMostrarFormulario(false);
    setJuegoAEditar(null);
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
        <button className="btn-primary" onClick={abrirFormularioAgregar}>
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
            <TarjetaJuego
              key={juego._id}
              juego={juego}
              onEliminar={handleEliminar}
              onToggleCompletado={handleToggleCompletado}
              onVerDetalles={handleVerDetalles}
              onEditar={abrirFormularioEditar}
            />
          ))}
        </div>
      ) : (
        <div className="sin-resultados">
          <h3>😕 No se encontraron juegos</h3>
          <p>Intenta con otros filtros o agrega nuevos juegos a tu biblioteca</p>
        </div>
      )}

      {mostrarFormulario && (
        <div className="modal-overlay" onClick={handleCancelarFormulario}>
          <div className="modal-content modal-formulario" onClick={(e) => e.stopPropagation()}>
            <FormularioJuego
              juegoAEditar={juegoAEditar}
              onGuardar={handleGuardarJuego}
              onCancelar={handleCancelarFormulario}
            />
          </div>
        </div>
      )}

      {juegoSeleccionado && (
        <div className="modal-overlay" onClick={cerrarDetalles}>
          <div className="modal-content modal-detalles" onClick={(e) => e.stopPropagation()}>
            <button className="btn-cerrar" onClick={cerrarDetalles}>✖️</button>
            
            <div className="detalles-contenido">
              <img 
                src={juegoSeleccionado.imagenPortada} 
                alt={juegoSeleccionado.titulo}
                className="detalles-imagen"
              />
              
              <div className="detalles-info">
                <h2>{juegoSeleccionado.titulo}</h2>
                
                {juegoSeleccionado.completado && (
                  <span className="badge-completado-detalle">✅ Completado</span>
                )}
                
                <div className="detalles-item">
                  <strong>Desarrollador:</strong> {juegoSeleccionado.desarrollador}
                </div>
                
                <div className="detalles-item">
                  <strong>Género:</strong> {juegoSeleccionado.genero}
                </div>
                
                <div className="detalles-item">
                  <strong>Plataforma:</strong> {juegoSeleccionado.plataforma}
                </div>
                
                <div className="detalles-item">
                  <strong>Año:</strong> {juegoSeleccionado.añoLanzamiento}
                </div>
                
                <div className="detalles-descripcion">
                  <strong>Descripción:</strong>
                  <p>{juegoSeleccionado.descripcion}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BibliotecaJuegos;