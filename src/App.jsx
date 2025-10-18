import React, { useState } from 'react';
import BibliotecaJuegos from './components/BibliotecaJuegos/BibliotecaJuegos';
import ListaReseñas from './components/ListaReseñas/ListaReseñas';
import EstadisticasPersonales from './components/EstadisticasPersonales/EstadisticasPersonales';
import { juegosMock, reseniasMock } from './utils/mockData';
import './App.css';
import './styles/global.css';

function App() {
  const [vistaActual, setVistaActual] = useState('biblioteca');
  const [juegos] = useState(juegosMock);
  const [reseñas] = useState(reseniasMock);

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
          <ListaReseñas juegos={juegos} />
        )}
        {vistaActual === 'estadisticas' && (
          <EstadisticasPersonales juegos={juegos} reseñas={reseñas} />
        )}
      </main>
    </div>
  );
}

export default App;