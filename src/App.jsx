import React, { useState, useEffect } from 'react';
import BibliotecaJuegos from './components/BibliotecaJuegos/BibliotecaJuegos';
import ListaReseñas from './components/ListaReseñas/ListaReseñas';
import EstadisticasPersonales from './components/EstadisticasPersonales/EstadisticasPersonales';
import { obtenerJuegos } from './services/juegoService';
import { obtenerReseñas } from './services/reseñaService';
import { juegosMock, reseniasMock } from './utils/mockData';
import './App.css';
import './styles/global.css';

function App() {
  const [vistaActual, setVistaActual] = useState('biblioteca');
  const [juegos, setJuegos] = useState([]);
  const [resenas, setResenas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modoConexion, setModoConexion] = useState('backend'); // 'backend' o 'mock'

  // Cargar datos al montar el componente
  useEffect(() => {
    cargarDatos();
  }, [modoConexion]);

  const cargarDatos = async () => {
    if (modoConexion === 'mock') {
      // Usar datos de prueba
      setJuegos(juegosMock);
      setResenas(reseniasMock);
      setLoading(false);
      setError(null);
    } else {
      // Cargar desde el backend
      try {
        setLoading(true);
        setError(null);

        // Cargar juegos y reseñas en paralelo
        const [juegosData, resenasData] = await Promise.all([
          obtenerJuegos(),
          obtenerReseñas()
        ]);

        setJuegos(juegosData);
        setResenas(resenasData);
      } catch (err) {
        setError(err.message);
        console.error('Error al cargar datos:', err);

        // Fallback a datos mock si falla el backend
        console.log('Usando datos mock como fallback...');
        setJuegos(juegosMock);
        setResenas(reseniasMock);
        setModoConexion('mock');
      } finally {
        setLoading(false);
      }
    }
  };

  const cambiarModoConexion = () => {
    const nuevoModo = modoConexion === 'backend' ? 'mock' : 'backend';
    setModoConexion(nuevoModo);
  };

  return (
    <div className="app">
      <header>
        <div className="header-content">
          <h1>🎮 GameTracker</h1>
          <p>Tu biblioteca personal de videojuegos</p>
        </div>
        <nav className="nav-tabs">
          <button
            className={vistaActual === 'biblioteca' ? 'active' : ''}
            onClick={() => setVistaActual('biblioteca')}
          >
            📚 Biblioteca
          </button>
          <button
            className={vistaActual === 'reseñas' ? 'active' : ''}
            onClick={() => setVistaActual('reseñas')}
          >
            ⭐ Reseñas
          </button>
          <button
            className={vistaActual === 'estadisticas' ? 'active' : ''}
            onClick={() => setVistaActual('estadisticas')}
          >
            📊 Estadísticas
          </button>
        </nav>
      </header>

      <main className="container">
        {loading ? (
          <div className="loading-screen">
            <h2>⏳ Cargando datos...</h2>
            <p>Conectando con el servidor...</p>
          </div>
        ) : error && modoConexion === 'backend' ? (
          <div className="error-screen">
            <h2>❌ Error al conectar con el servidor</h2>
            <p>{error}</p>
            <p>Asegúrate de que el backend esté corriendo en http://localhost:3001</p>
            <div className="error-actions">
              <button className="btn-primary" onClick={cargarDatos}>
                🔄 Reintentar Conexión
              </button>
              <button className="btn-secondary" onClick={cambiarModoConexion}>
                📦 Usar Datos de Prueba
              </button>
            </div>
          </div>
        ) : (
          <>
            {vistaActual === 'biblioteca' && (
              <BibliotecaJuegos />
            )}
            {vistaActual === 'reseñas' && (
              <ListaReseñas juegos={juegos} />
            )}
            {vistaActual === 'estadisticas' && (
              <EstadisticasPersonales juegos={juegos} reseñas={resenas} />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;