import React, { useState, useEffect } from 'react';
import TarjetaJuego from '../TarjetaJuego/TarjetaJuego';
import FormularioJuego from '../FormularioJuego/FormularioJuego';
import { obtenerJuegos, crearJuego, actualizarJuego, eliminarJuego } from '../../services/juegoService';
import { GENEROS, PLATAFORMAS } from '../../utils/constants';
import './BibliotecaJuegos.css';

function BibliotecaJuegos() {
  const [juegos, setJuegos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroGenero, setFiltroGenero] = useState('');
  const [filtroPlataforma, setFiltroPlataforma] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [juegoAEditar, setJuegoAEditar] = useState(null);
  const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  useEffect(() => {
    cargarJuegos();
  }, []);

  const cargarJuegos = async () => {
    try {
      setLoading(true);
      const datos = await obtenerJuegos();
      setJuegos(datos);
    } catch (error) {
      mostrarMensaje('Error al cargar juegos: ' + error.message, 'error');
      console.error('Error al cargar juegos:', error);
    } finally {
      setLoading(false);
    }
  };

  const mostrarMensaje = (texto, tipo = 'success') => {
    setMensaje({ texto, tipo });
    setTimeout(() => setMensaje(null), 3000);
  };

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

  const handleEliminar = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este juego? También se eliminarán todas sus reseñas.')) {
      try {
        setLoading(true);
        await eliminarJuego(id);
        
        setJuegos(juegos.filter(juego => juego._id !== id));
        mostrarMensaje('Juego eliminado exitosamente', 'success');
      } catch (error) {
        mostrarMensaje('Error al eliminar juego: ' + error.message, 'error');
        console.error('Error al eliminar juego:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleToggleCompletado = async (id) => {
    try {
      setLoading(true);
      
      const juego = juegos.find(j => j._id === id);
      if (!juego) return;

      const juegoActualizado = await actualizarJuego(id, {
        ...juego,
        completado: !juego.completado
      });

      setJuegos(juegos.map(j => 
        j._id === id ? juegoActualizado : j
      ));

      mostrarMensaje(
        juegoActualizado.completado 
          ? '✅ Juego marcado como completado' 
          : '⬜ Juego marcado como pendiente',
        'success'
      );
    } catch (error) {
      mostrarMensaje('Error al actualizar juego: ' + error.message, 'error');
      console.error('Error al actualizar juego:', error);
    } finally {
      setLoading(false);
    }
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

  const handleGuardarJuego = async (juegoData) => {
    try {
      setLoading(true);
      
      if (juegoAEditar) {
        const juegoActualizado = await actualizarJuego(juegoAEditar._id, juegoData);
        
        setJuegos(juegos.map(j => 
          j._id === juegoAEditar._id ? juegoActualizado : j
        ));
        
        mostrarMensaje('Juego actualizado exitosamente', 'success');
      } else {
        const nuevoJuego = await crearJuego(juegoData);
        
        setJuegos([nuevoJuego, ...juegos]);
        
        mostrarMensaje('Juego agregado a tu biblioteca', 'success');
      }
      
      setMostrarFormulario(false);
      setJuegoAEditar(null);
    } catch (error) {
      mostrarMensaje('Error al guardar juego: ' + error.message, 'error');
      console.error('Error al guardar juego:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelarFormulario = () => {
    setMostrarFormulario(false);
    setJuegoAEditar(null);
  };

  return (
    <div className="biblioteca-container">
      {/* Mensaje de notificación */}
      {mensaje && (
        <div className={`notificacion ${mensaje.tipo}`}>
          {mensaje.texto}
        </div>
      )}

      {/* Overlay de loading */}
      {loading && (
        <div className="loading-overlay">
          <div className="spinner">⏳ Procesando...</div>
        </div>
      )}

      {/* Barra de herramientas */}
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

      {/* Filtros */}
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

      {/* Grid de juegos */}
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

      {/* Modal para agregar/editar juego */}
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

      {/* Modal para ver detalles del juego */}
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
                  <strong>Desarrollador:</strong> {juegoSeleccionado.desarrollador || 'No especificado'}
                </div>
                
                <div className="detalles-item">
                  <strong>Género:</strong> {juegoSeleccionado.genero}
                </div>
                
                <div className="detalles-item">
                  <strong>Plataforma:</strong> {juegoSeleccionado.plataforma}
                </div>
                
                <div className="detalles-item">
                  <strong>Año:</strong> {juegoSeleccionado.añoLanzamiento || 'No especificado'}
                </div>
                
                <div className="detalles-descripcion">
                  <strong>Descripción:</strong>
                  <p>{juegoSeleccionado.descripcion || 'Sin descripción'}</p>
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