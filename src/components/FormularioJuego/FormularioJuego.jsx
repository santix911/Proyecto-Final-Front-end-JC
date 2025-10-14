import React, { useState, useEffect } from 'react';
import { GENEROS, PLATAFORMAS } from "../../utils/constants";
import './FormularioJuego.css';

function FormularioJuego({ juegoAEditar, onGuardar, onCancelar }) {
  const [formulario, setFormulario] = useState({
    titulo: '',
    genero: '',
    plataforma: '',
    añoLanzamiento: new Date().getFullYear(),
    desarrollador: '',
    imagenPortada: '',
    descripcion: '',
    completado: false
  });

  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (juegoAEditar) {
      setFormulario(juegoAEditar);
    }
  }, [juegoAEditar]);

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
  }

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!formulario.titulo.trim()) {
      nuevosErrores.titulo = 'El título es obligatorio';
    } else if (formulario.titulo.length < 1 || formulario.titulo.length > 100) {
      nuevosErrores.titulo = 'El título debe tener entre 1 y 100 caracteres';
    }

    if (!formulario.genero) {
      nuevosErrores.genero = 'Debes seleccionar un género';
    }

    if (!formulario.plataforma) {
      nuevosErrores.plataforma = 'Debes seleccionar una plataforma';
    }

    if (formulario.añoLanzamiento < 1970 || formulario.añoLanzamiento > new Date().getFullYear() + 2) {
      nuevosErrores.añoLanzamiento = `El año debe estar entre 1970 y ${new Date().getFullYear() + 2}`;
    }

    if (formulario.desarrollador && formulario.desarrollador.length > 100) {
      nuevosErrores.desarrollador = 'El desarrollador no puede exceder 100 caracteres';
    }

    if (formulario.descripcion && formulario.descripcion.length > 500) {
      nuevosErrores.descripcion = 'La descripción no puede exceder 500 caracteres';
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

  return (
    <div className="formulario-juego">
      <h2>{juegoAEditar ? '✏️ Editar Juego' : '➕ Agregar Nuevo Juego'}</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="titulo">
            Título <span className="requerido">*</span>
          </label>
          <input
            type="text"
            id="titulo"
            name="titulo"
            value={formulario.titulo}
            onChange={handleChange}
            placeholder="Ej: The Legend of Zelda"
            className={errores.titulo ? 'input-error' : ''}
          />
          {errores.titulo && <span className="mensaje-error">{errores.titulo}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="genero">
            Género <span className="requerido">*</span>
          </label>
          <select
            id="genero"
            name="genero"
            value={formulario.genero}
            onChange={handleChange}
            className={errores.genero ? 'input-error' : ''}
          >
            <option value="">Selecciona un género</option>
            {GENEROS.map(genero => (
              <option key={genero} value={genero}>{genero}</option>
            ))}
          </select>
          {errores.genero && <span className="mensaje-error">{errores.genero}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="plataforma">
            Plataforma <span className="requerido">*</span>
          </label>
          <select
            id="plataforma"
            name="plataforma"
            value={formulario.plataforma}
            onChange={handleChange}
            className={errores.plataforma ? 'input-error' : ''}
          >
            <option value="">Selecciona una plataforma</option>
            {PLATAFORMAS.map(plataforma => (
              <option key={plataforma} value={plataforma}>{plataforma}</option>
            ))}
          </select>
          {errores.plataforma && <span className="mensaje-error">{errores.plataforma}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="añoLanzamiento">Año de Lanzamiento</label>
          <input
            type="number"
            id="añoLanzamiento"
            name="añoLanzamiento"
            value={formulario.añoLanzamiento}
            onChange={handleChange}
            min="1970"
            max={new Date().getFullYear() + 2}
            className={errores.añoLanzamiento ? 'input-error' : ''}
          />
          {errores.añoLanzamiento && <span className="mensaje-error">{errores.añoLanzamiento}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="desarrollador">Desarrollador</label>
          <input
            type="text"
            id="desarrollador"
            name="desarrollador"
            value={formulario.desarrollador}
            onChange={handleChange}
            placeholder="Ej: Nintendo"
            className={errores.desarrollador ? 'input-error' : ''}
          />
          {errores.desarrollador && <span className="mensaje-error">{errores.desarrollador}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="imagenPortada">URL de la Portada</label>
          <input
            type="url"
            id="imagenPortada"
            name="imagenPortada"
            value={formulario.imagenPortada}
            onChange={handleChange}
            placeholder="https://ejemplo.com/imagen.jpg"
          />
          <small className="form-ayuda">
            Opcional. Si no se proporciona, se usará una imagen por defecto.
          </small>
          
          {formulario.imagenPortada && (
            <div className="imagen-preview">
              <img 
                src={formulario.imagenPortada} 
                alt="Vista previa"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/150x200?text=Imagen+no+válida';
                }}
              />
            </div>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={formulario.descripcion}
            onChange={handleChange}
            placeholder="Escribe una breve descripción del juego..."
            rows="4"
            className={errores.descripcion ? 'input-error' : ''}
          />
          <small className="form-ayuda">
            {formulario.descripcion.length}/500 caracteres
          </small>
          {errores.descripcion && <span className="mensaje-error">{errores.descripcion}</span>}
        </div>

        <div className="form-group-checkbox">
          <label>
            <input
              type="checkbox"
              name="completado"
              checked={formulario.completado}
              onChange={handleChange}
            />
            <span>¿Has completado este juego?</span>
          </label>
        </div>

        <div className="form-botones">
          <button type="submit" className="btn-primary">
            {juegoAEditar ? '💾 Guardar Cambios' : '➕ Agregar Juego'}
          </button>
          <button type="button" className="btn-secondary" onClick={onCancelar}>
            ❌ Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default FormularioJuego;

