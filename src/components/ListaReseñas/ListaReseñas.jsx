import React, { useState, useEffect } from 'react';
import TarjetaReseña from '../TarjetaReseña/TarjetaReseña';
import FormularioReseña from '../FormularioReseña/FormularioReseña';
import { obtenerReseñas, crearReseña, actualizarReseña, eliminarReseña } from '../../services/reseñaService';
import { obtenerJuegos } from '../../services/juegoService';
import './ListaReseñas.css';

function ListaReseñas() {
  const [reseñas, setReseñas] = useState([]);
  const [juegos, setJuegos] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [reseñaAEditar, setReseñaAEditar] = useState(null);
  const [filtroJuego, setFiltroJuego] = useState('');
  const [filtroPuntuacion, setFiltroPuntuacion] = useState('');
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      
      const [juegosData, reseñasData] = await Promise.all([
        obtenerJuegos(),
        obtenerReseñas()
      ]);
      
      setJuegos(juegosData);
      setReseñas(reseñasData);
    } catch (error) {
      mostrarMensaje('Error al cargar datos: ' + error.message, 'error');
      console.error('Error al cargar datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const mostrarMensaje = (texto, tipo = 'success') => {
    setMensaje({ texto, tipo });
    setTimeout(() => setMensaje(null), 3000);
  };

  const reseñasFiltradas = reseñas.filter(reseña => {
    const cumpleJuego = !filtroJuego || reseña.juegoId === filtroJuego;
    const cumplePuntuacion = !filtroPuntuacion || reseña.puntuacion >= parseInt(filtroPuntuacion);
    return cumpleJuego && cumplePuntuacion;
  });

  const reseñasOrdenadas = [...reseñasFiltradas].sort((a, b) => 
    new Date(b.fechaCreacion) - new Date(a.fechaCreacion)
  );

  const limpiarFiltros = () => {
    setFiltroJuego('');
    setFiltroPuntuacion('');
  };

  const abrirFormularioAgregar = () => {
    setReseñaAEditar(null);
    setMostrarFormulario(true);
  };

  const abrirFormularioEditar = (reseña) => {
    setReseñaAEditar(reseña);
    setMostrarFormulario(true);
  };

  const handleGuardarReseña = async (reseñaData) => {
    try {
      setLoading(true);
      
      if (reseñaAEditar) {
        const reseñaActualizada = await actualizarReseña(reseñaAEditar._id, reseñaData);
        
        setReseñas(reseñas.map(r => 
          r._id === reseñaAEditar._id ? reseñaActualizada : r
        ));
        
        mostrarMensaje('Reseña actualizada exitosamente', 'success');
      } else {
        const nuevaReseña = await crearReseña(reseñaData);
        
        setReseñas([nuevaReseña, ...reseñas]);
        
        mostrarMensaje('Reseña publicada exitosamente', 'success');
      }
      
      setMostrarFormulario(false);
      setReseñaAEditar(null);
    } catch (error) {
      mostrarMensaje('Error al guardar reseña: ' + error.message, 'error');
      console.error('Error al guardar reseña:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEliminarReseña = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta reseña?')) {
      try {
        setLoading(true);
        await eliminarReseña(id);
        
        setReseñas(reseñas.filter(r => r._id !== id));
        
        mostrarMensaje('Reseña eliminada exitosamente', 'success');
      } catch (error) {
        mostrarMensaje('Error al eliminar reseña: ' + error.message, 'error');
        console.error('Error al eliminar reseña:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancelarFormulario = () => {
    setMostrarFormulario(false);
    setReseñaAEditar(null);
  };

  return (
    <div className="lista-reseñas-container">
      {mensaje && (
        <div className={`notificacion ${mensaje.tipo}`}>
          {mensaje.texto}
        </div>
      )}

      {loading && (
        <div className="loading-overlay">
          <div className="spinner">⏳ Procesando...</div>
        </div>
      )}

      <div className="reseñas-header">
        <div className="header-info">
          <h2>⭐ Mis Reseñas</h2>
          <span className="contador-reseñas">
            {reseñasOrdenadas.length} {reseñasOrdenadas.length === 1 ? 'reseña' : 'reseñas'}
          </span>
        </div>
        <button className="btn-primary" onClick={abrirFormularioAgregar}>
          ➕ Nueva Reseña
        </button>
      </div>


      <div className="filtros-container">
        <div className="filtros-selectores">
          <select 
            value={filtroJuego} 
            onChange={(e) => setFiltroJuego(e.target.value)}
            className="filtro-select"
          >
            <option value="">Todos los juegos</option>
            {juegos.map(juego => (
              <option key={juego._id} value={juego._id}>{juego.titulo}</option>
            ))}
          </select>

          <select 
            value={filtroPuntuacion} 
            onChange={(e) => setFiltroPuntuacion(e.target.value)}
            className="filtro-select"
          >
            <option value="">Todas las puntuaciones</option>
            <option value="5">⭐⭐⭐⭐⭐ 5 estrellas</option>
            <option value="4">⭐⭐⭐⭐ 4+ estrellas</option>
            <option value="3">⭐⭐⭐ 3+ estrellas</option>
            <option value="2">⭐⭐ 2+ estrellas</option>
            <option value="1">⭐ 1+ estrellas</option>
          </select>

          {(filtroJuego || filtroPuntuacion) && (
            <button onClick={limpiarFiltros} className="btn-limpiar">
              ✖️ Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {reseñasOrdenadas.length > 0 ? (
        <div className="reseñas-lista">
          {reseñasOrdenadas.map(reseña => {
            const juego = juegos.find(j => j._id === reseña.juegoId);
            return (
              <TarjetaReseña
                key={reseña._id}
                reseña={reseña}
                juego={juego}
                onEditar={abrirFormularioEditar}
                onEliminar={handleEliminarReseña}
              />
            );
          })}
        </div>
      ) : (
        <div className="sin-resultados">
          <h3>😕 No hay reseñas</h3>
          <p>Comienza escribiendo tu primera reseña sobre un juego</p>
        </div>
      )}

      {mostrarFormulario && (
        <div className="modal-overlay" onClick={handleCancelarFormulario}>
          <div className="modal-content modal-formulario" onClick={(e) => e.stopPropagation()}>
            <FormularioReseña
              reseñaAEditar={reseñaAEditar}
              juegos={juegos}
              onGuardar={handleGuardarReseña}
              onCancelar={handleCancelarFormulario}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default ListaReseñas;