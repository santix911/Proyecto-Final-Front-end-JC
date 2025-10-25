const API_URL = 'http://localhost:3001/api';

export const obtenerJuegos = async (filtros = {}) => {
  try {
    const params = new URLSearchParams();
    
    if (filtros.genero) params.append('genero', filtros.genero);
    if (filtros.plataforma) params.append('plataforma', filtros.plataforma);
    if (filtros.completado !== undefined) params.append('completado', filtros.completado);
    
    const url = params.toString() 
      ? `${API_URL}/juegos?${params.toString()}`
      : `${API_URL}/juegos`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const datos = await response.json();
    return datos;
  } catch (error) {
    console.error('Error al obtener juegos:', error);
    throw error;
  }
};

export const obtenerJuegoPorId = async (id) => {
  try {
    const response = await fetch(`${API_URL}/juegos/${id}`);
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `Error HTTP: ${response.status}`);
    }
    
    const datos = await response.json();
    return datos;
  } catch (error) {
    console.error('Error al obtener juego:', error);
    throw error;
  }
};

export const crearJuego = async (juegoData) => {
  try {
    const response = await fetch(`${API_URL}/juegos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(juegoData),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `Error HTTP: ${response.status}`);
    }
    
    const datos = await response.json();
    return datos.juego; 
  } catch (error) {
    console.error('Error al crear juego:', error);
    throw error;
  }
};


export const actualizarJuego = async (id, juegoData) => {
  try {
    const response = await fetch(`${API_URL}/juegos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(juegoData),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `Error HTTP: ${response.status}`);
    }
    
    const datos = await response.json();
    return datos.juego; 
  } catch (error) {
    console.error('Error al actualizar juego:', error);
    throw error;
  }
};

export const eliminarJuego = async (id) => {
  try {
    const response = await fetch(`${API_URL}/juegos/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `Error HTTP: ${response.status}`);
    }
    
    const datos = await response.json();
    return datos; 
  } catch (error) {
    console.error('Error al eliminar juego:', error);
    throw error;
  }
};