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
  const [reseñas, setReseñas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modoConexion, setModoConexion] = useState('backend'); // 'backend' o 'mock'

  useEffect(() => {
    if (vistaActual === 'estadisticas') {
      cargarDatos();
    }
  }, [modoConexion, vistaActual]);

  const cargarDatos = async () => {
    if (modoConexion === 'mock') {
      setJuegos(juegosMock);
      setReseñas(reseniasMock);
      setLoading(false);
      setError(null);
    } else {
      try {
        setLoading(true);
        setError(null);

        const [juegosData, reseñasData] = await Promise.all([
          obtenerJuegos(),
          obtenerReseñas()
        ]);

        setJuegos(juegosData);
        setReseñas(reseñasData);
      } catch (err) {
        setError(err.message);
        console.error('Error al cargar datos:', err);

        console.log('Usando datos mock como fallback...');
        setJuegos(juegosMock);
        setReseñas(reseniasMock);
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
        {vistaActual === 'biblioteca' && (
          <BibliotecaJuegos />
        )}
        {vistaActual === 'reseñas' && (
          <ListaReseñas />
        )}
        {vistaActual === 'estadisticas' && (
          loading ? (
            <div className="loading-screen">
              <h2>⏳ Cargando estadísticas...</h2>
              <p>Analizando tus datos...</p>
            </div>
          ) : (
            <EstadisticasPersonales juegos={juegos} reseñas={reseñas} />
          )
        )}
      </main>
    </div>
  );
}

export default App;