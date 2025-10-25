const API_URL = 'http://localhost:3001/api';

export const obtenerReseñas = async () => {
  try {
    const response = await fetch(`${API_URL}/resenias`);
    
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    
    const datos = await response.json();
    return datos;
  } catch (error) {
    console.error('Error al obtener reseñas:', error);
    throw error;
  }
};

export const obtenerReseñasPorJuego = async (juegoId) => {
  try {
    const response = await fetch(`${API_URL}/resenias/juego/${juegoId}`);
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `Error HTTP: ${response.status}`);
    }
    
    const datos = await response.json();
    return datos;
  } catch (error) {
    console.error('Error al obtener reseñas del juego:', error);
    throw error;
  }
};

export const crearReseña = async (reseñaData) => {
  try {
    const response = await fetch(`${API_URL}/resenias`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(reseñaData),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `Error HTTP: ${response.status}`);
    }
    
    const datos = await response.json();
    return datos.resenia; 
  } catch (error) {
    console.error('Error al crear reseña:', error);
    throw error;
  }
};

export const actualizarReseña = async (id, reseñaData) => {
  try {
    const response = await fetch(`${API_URL}/resenias/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(reseñaData),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `Error HTTP: ${response.status}`);
    }
    
    const datos = await response.json();
    return datos.resenia; 
  } catch (error) {
    console.error('Error al actualizar reseña:', error);
    throw error;
  }
};

export const eliminarReseña = async (id) => {
  try {
    const response = await fetch(`${API_URL}/resenias/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `Error HTTP: ${response.status}`);
    }
    
    const datos = await response.json();
    return datos; 
  } catch (error) {
    console.error('Error al eliminar reseña:', error);
    throw error;
  }
};