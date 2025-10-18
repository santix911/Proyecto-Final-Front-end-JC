import React from 'react';
import './EstadisticasPersonales.css';

function EstadisticasPersonales({ juegos, reseñas }) {
  // Calcular estadísticas de juegos
  const totalJuegos = juegos.length;
  const juegosCompletados = juegos.filter(j => j.completado).length;
  const juegosPendientes = totalJuegos - juegosCompletados;
  const porcentajeCompletado = totalJuegos > 0 ? Math.round((juegosCompletados / totalJuegos) * 100) : 0;

  // Calcular estadísticas de reseñas
  const totalReseñas = reseñas.length;
  const totalHorasJugadas = reseñas.reduce((total, r) => total + (r.horasJugadas || 0), 0);
  const puntuacionPromedio = reseñas.length > 0 
    ? (reseñas.reduce((total, r) => total + r.puntuacion, 0) / reseñas.length).toFixed(1)
    : 0;

  // Contar géneros
  const generosCont = {};
  juegos.forEach(juego => {
    generosCont[juego.genero] = (generosCont[juego.genero] || 0) + 1;
  });
  const generosOrdenados = Object.entries(generosCont)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Contar plataformas
  const plataformasCont = {};
  juegos.forEach(juego => {
    plataformasCont[juego.plataforma] = (plataformasCont[juego.plataforma] || 0) + 1;
  });
  const plataformasOrdenadas = Object.entries(plataformasCont)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Reseñas recomendadas
  const reseñasRecomendadas = reseñas.filter(r => r.recomendaria).length;
  const porcentajeRecomendado = reseñas.length > 0 
    ? Math.round((reseñasRecomendadas / reseñas.length) * 100)
    : 0;

  // Función para renderizar estrellas
  const renderEstrellas = (puntuacion) => {
    const estrellas = [];
    const puntuacionRedondeada = Math.round(puntuacion);
    for (let i = 1; i <= 5; i++) {
      estrellas.push(
        <span key={i} className="estrella-stat">
          {i <= puntuacionRedondeada ? '⭐' : '☆'}
        </span>
      );
    }
    return estrellas;
  };

  return (
    <div className="estadisticas-container">
      <div className="estadisticas-header">
        <h2>📊 Estadísticas Personales</h2>
        <p className="estadisticas-subtitle">
          Resumen de tu actividad gaming
        </p>
      </div>

      {/* Cards de métricas principales */}
      <div className="metricas-grid">
        {/* Total de juegos */}
        <div className="metrica-card">
          <div className="metrica-icono">🎮</div>
          <div className="metrica-info">
            <h3 className="metrica-valor">{totalJuegos}</h3>
            <p className="metrica-label">Juegos en biblioteca</p>
          </div>
        </div>

        {/* Juegos completados */}
        <div className="metrica-card destacada">
          <div className="metrica-icono">✅</div>
          <div className="metrica-info">
            <h3 className="metrica-valor">{juegosCompletados}</h3>
            <p className="metrica-label">Juegos completados</p>
            <div className="metrica-extra">{porcentajeCompletado}% del total</div>
          </div>
        </div>

        {/* Total de reseñas */}
        <div className="metrica-card">
          <div className="metrica-icono">⭐</div>
          <div className="metrica-info">
            <h3 className="metrica-valor">{totalReseñas}</h3>
            <p className="metrica-label">Reseñas escritas</p>
          </div>
        </div>

        {/* Horas jugadas */}
        <div className="metrica-card">
          <div className="metrica-icono">⏱️</div>
          <div className="metrica-info">
            <h3 className="metrica-valor">{totalHorasJugadas}</h3>
            <p className="metrica-label">Horas jugadas</p>
          </div>
        </div>

        {/* Puntuación promedio */}
        <div className="metrica-card destacada">
          <div className="metrica-icono">⭐</div>
          <div className="metrica-info">
            <h3 className="metrica-valor">{puntuacionPromedio}</h3>
            <p className="metrica-label">Puntuación promedio</p>
            <div className="metrica-estrellas">
              {renderEstrellas(parseFloat(puntuacionPromedio))}
            </div>
          </div>
        </div>

        {/* Juegos pendientes */}
        <div className="metrica-card">
          <div className="metrica-icono">📋</div>
          <div className="metrica-info">
            <h3 className="metrica-valor">{juegosPendientes}</h3>
            <p className="metrica-label">Juegos pendientes</p>
          </div>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="progreso-section">
        <h3>Progreso de Completado</h3>
        <div className="progreso-bar-container">
          <div 
            className="progreso-bar-fill"
            style={{ width: `${porcentajeCompletado}%` }}
          >
            <span className="progreso-texto">{porcentajeCompletado}%</span>
          </div>
        </div>
        <div className="progreso-labels">
          <span>{juegosCompletados} completados</span>
          <span>{juegosPendientes} pendientes</span>
        </div>
      </div>

      {/* Grids de análisis */}
      <div className="analisis-grid">
        {/* Géneros más jugados */}
        <div className="analisis-card">
          <h3>🎯 Top 5 Géneros</h3>
          {generosOrdenados.length > 0 ? (
            <div className="ranking-lista">
              {generosOrdenados.map(([genero, cantidad], index) => {
                const porcentaje = Math.round((cantidad / totalJuegos) * 100);
                return (
                  <div key={genero} className="ranking-item">
                    <div className="ranking-info">
                      <span className="ranking-posicion">#{index + 1}</span>
                      <span className="ranking-nombre">{genero}</span>
                      <span className="ranking-cantidad">{cantidad} juegos</span>
                    </div>
                    <div className="ranking-bar-container">
                      <div 
                        className="ranking-bar"
                        style={{ width: `${porcentaje}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="sin-datos">No hay géneros registrados</p>
          )}
        </div>

        {/* Plataformas favoritas */}
        <div className="analisis-card">
          <h3>🎮 Top 5 Plataformas</h3>
          {plataformasOrdenadas.length > 0 ? (
            <div className="ranking-lista">
              {plataformasOrdenadas.map(([plataforma, cantidad], index) => {
                const porcentaje = Math.round((cantidad / totalJuegos) * 100);
                return (
                  <div key={plataforma} className="ranking-item">
                    <div className="ranking-info">
                      <span className="ranking-posicion">#{index + 1}</span>
                      <span className="ranking-nombre">{plataforma}</span>
                      <span className="ranking-cantidad">{cantidad} juegos</span>
                    </div>
                    <div className="ranking-bar-container">
                      <div 
                        className="ranking-bar plataforma"
                        style={{ width: `${porcentaje}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="sin-datos">No hay plataformas registradas</p>
          )}
        </div>
      </div>

      {/* Recomendaciones */}
      {reseñas.length > 0 && (
        <div className="recomendaciones-section">
          <h3>👍 Nivel de Recomendación</h3>
          <div className="recomendaciones-stats">
            <div className="rec-stat positiva">
              <div className="rec-icono">👍</div>
              <div className="rec-info">
                <h4>{reseñasRecomendadas}</h4>
                <p>Recomendados</p>
              </div>
            </div>
            <div className="rec-stat negativa">
              <div className="rec-icono">👎</div>
              <div className="rec-info">
                <h4>{reseñas.length - reseñasRecomendadas}</h4>
                <p>No recomendados</p>
              </div>
            </div>
            <div className="rec-stat total">
              <div className="rec-icono">📊</div>
              <div className="rec-info">
                <h4>{porcentajeRecomendado}%</h4>
                <p>Tasa de recomendación</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mensaje si no hay datos */}
      {totalJuegos === 0 && (
        <div className="sin-datos-general">
          <h3>📊 Aún no hay estadísticas</h3>
          <p>Agrega juegos y escribe reseñas para ver tus estadísticas personales</p>
        </div>
      )}
    </div>
  );
}

export default EstadisticasPersonales;