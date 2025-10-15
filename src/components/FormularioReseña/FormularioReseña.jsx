import React, { useState, useEffect } from 'react';
import { DIFICULTADES } from '../../utils/constants';
import './FormularioReseña.css';

function FormularioReseña({ reseñaAEditar, juegos, onGuardar, onCancelar }) {
  const [formulario, setFormulario] = useState({
    juegoId: '',
    puntuacion: 5,
    textoReseña: '',
    horasJugadas: 0,
    dificultad: '',
    recomendaria: true
  });

  const [errores, setErrores] = useState({});
  const [puntuacionHover, setPuntuacionHover] = useState(0);


  useEffect(() => {
    if (reseñaAEditar) {
      setFormulario(reseñaAEditar);
    }
  }, [reseñaAEditar]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormulario({
      ...formulario,
      [name]: type === 'checkbox' ? checked : value
    });

    if (errores[name]) {
      setErrores({
        ...errores,
        [name]: ''
      });
    }
  };

  const handlePuntuacionClick = (puntuacion) => {
    setFormulario({
      ...formulario,
      puntuacion
    });
    if (errores.puntuacion) {
      setErrores({
        ...errores,
        puntuacion: ''
      });
    }
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!formulario.juegoId && !reseñaAEditar) {
      nuevosErrores.juegoId = 'Debes seleccionar un juego';
    }

    if (!formulario.puntuacion || formulario.puntuacion < 1 || formulario.puntuacion > 5) {
      nuevosErrores.puntuacion = 'La puntuación debe ser entre 1 y 5 estrellas';
    }

    if (!formulario.textoReseña.trim()) {
      nuevosErrores.textoReseña = 'La reseña es obligatoria';
    } else if (formulario.textoReseña.length < 10) {
      nuevosErrores.textoReseña = 'La reseña debe tener al menos 10 caracteres';
    } else if (formulario.textoReseña.length > 1000) {
      nuevosErrores.textoReseña = 'La reseña no puede exceder 1000 caracteres';
    }

    if (formulario.horasJugadas < 0) {
      nuevosErrores.horasJugadas = 'Las horas no pueden ser negativas';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validarFormulario()) {
      onGuardar(formulario);
    }
  };


  const juegoSeleccionado = juegos.find(j => j._id === formulario.juegoId);

  return (
    <div className="formulario-reseña">
      <h2>{reseñaAEditar ? '✏️ Editar Reseña' : '⭐ Nueva Reseña'}</h2>
      
      <form onSubmit={handleSubmit}>

        {!reseñaAEditar && (
          <div className="form-group">
            <label htmlFor="juegoId">
              Juego <span className="requerido">*</span>
            </label>
            <select
              id="juegoId"
              name="juegoId"
              value={formulario.juegoId}
              onChange={handleChange}
              className={errores.juegoId ? 'input-error' : ''}
            >
              <option value="">Selecciona un juego</option>
              {juegos.map(juego => (
                <option key={juego._id} value={juego._id}>
                  {juego.titulo} ({juego.plataforma})
                </option>
              ))}
            </select>
            {errores.juegoId && <span className="mensaje-error">{errores.juegoId}</span>}
          </div>
        )}

   
        {reseñaAEditar && juegoSeleccionado && (
          <div className="juego-info-display">
            <strong>Juego:</strong> {juegoSeleccionado.titulo}
          </div>
        )}

    
        <div className="form-group">
          <label>
            Puntuación <span className="requerido">*</span>
          </label>
          <div className="estrellas-selector">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={`estrella-btn ${star <= (puntuacionHover || formulario.puntuacion) ? 'activa' : ''}`}
                onClick={() => handlePuntuacionClick(star)}
                onMouseEnter={() => setPuntuacionHover(star)}
                onMouseLeave={() => setPuntuacionHover(0)}
              >
                {star <= (puntuacionHover || formulario.puntuacion) ? '⭐' : '☆'}
              </button>
            ))}
            <span className="puntuacion-texto">
              {formulario.puntuacion}/5 estrella{formulario.puntuacion !== 1 ? 's' : ''}
            </span>
          </div>
          {errores.puntuacion && <span className="mensaje-error">{errores.puntuacion}</span>}
        </div>

     
        <div className="form-group">
          <label htmlFor="textoReseña">
            Tu reseña <span className="requerido">*</span>
          </label>
          <textarea
            id="textoReseña"
            name="textoReseña"
            value={formulario.textoReseña}
            onChange={handleChange}
            placeholder="¿Qué te pareció este juego? Comparte tu experiencia..."
            rows="6"
            className={errores.textoReseña ? 'input-error' : ''}
          />
          <small className="form-ayuda">
            {formulario.textoReseña.length}/1000 caracteres (mínimo 10)
          </small>
          {errores.textoReseña && <span className="mensaje-error">{errores.textoReseña}</span>}
        </div>

      
        <div className="form-group">
          <label htmlFor="horasJugadas">Horas jugadas</label>
          <input
            type="number"
            id="horasJugadas"
            name="horasJugadas"
            value={formulario.horasJugadas}
            onChange={handleChange}
            min="0"
            placeholder="0"
            className={errores.horasJugadas ? 'input-error' : ''}
          />
          {errores.horasJugadas && <span className="mensaje-error">{errores.horasJugadas}</span>}
        </div>

       
        <div className="form-group">
          <label htmlFor="dificultad">Dificultad</label>
          <select
            id="dificultad"
            name="dificultad"
            value={formulario.dificultad}
            onChange={handleChange}
          >
            <option value="">Sin especificar</option>
            {DIFICULTADES.map(dif => (
              <option key={dif} value={dif}>{dif}</option>
            ))}
          </select>
        </div>

       
        <div className="form-group-checkbox">
          <label>
            <input
              type="checkbox"
              name="recomendaria"
              checked={formulario.recomendaria}
              onChange={handleChange}
            />
            <span>¿Recomendarías este juego?</span>
          </label>
        </div>

        
        <div className="form-botones">
          <button type="submit" className="btn-primary">
            {reseñaAEditar ? '💾 Guardar Cambios' : '⭐ Publicar Reseña'}
          </button>
          <button type="button" className="btn-secondary" onClick={onCancelar}>
            ❌ Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormularioReseña;