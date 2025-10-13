export const juegosMock = [
  {
    _id: '1',
    titulo: 'The Legend of Zelda: Breath of the Wild',
    genero: 'Aventura',
    plataforma: 'Nintendo Switch',
    añoLanzamiento: 2017,
    desarrollador: 'Nintendo',
    imagenPortada: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=300&h=400&fit=crop',
    descripcion: 'Una aventura épica en un mundo abierto lleno de exploración y descubrimientos.',
    completado: true,
    fechaCreacion: new Date('2024-01-15')
  },
  {
    _id: '2',
    titulo: 'Elden Ring',
    genero: 'RPG',
    plataforma: 'PC',
    añoLanzamiento: 2022,
    desarrollador: 'FromSoftware',
    imagenPortada: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=300&h=400&fit=crop',
    descripcion: 'Un RPG de acción oscuro y desafiante en un mundo fantástico.',
    completado: false,
    fechaCreacion: new Date('2024-02-20')
  },
  {
    _id: '3',
    titulo: 'God of War Ragnarök',
    genero: 'Acción',
    plataforma: 'PlayStation',
    añoLanzamiento: 2022,
    desarrollador: 'Santa Monica Studio',
    imagenPortada: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=300&h=400&fit=crop',
    descripcion: 'Kratos y Atreus se enfrentan al destino en la mitología nórdica.',
    completado: true,
    fechaCreacion: new Date('2024-03-10')
  },
  {
    _id: '4',
    titulo: 'Minecraft',
    genero: 'Simulación',
    plataforma: 'PC',
    añoLanzamiento: 2011,
    desarrollador: 'Mojang',
    imagenPortada: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=300&h=400&fit=crop',
    descripcion: 'Construye, explora y sobrevive en un mundo de bloques infinito.',
    completado: false,
    fechaCreacion: new Date('2024-01-05')
  },
  {
    _id: '5',
    titulo: 'Resident Evil 4 Remake',
    genero: 'Horror',
    plataforma: 'PlayStation',
    añoLanzamiento: 2023,
    desarrollador: 'Capcom',
    imagenPortada: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=300&h=400&fit=crop',
    descripcion: 'El clásico survival horror reimaginado con gráficos modernos.',
    completado: false,
    fechaCreacion: new Date('2024-04-12')
  },
  {
    _id: '6',
    titulo: 'Super Mario Odyssey',
    genero: 'Aventura',
    plataforma: 'Nintendo Switch',
    añoLanzamiento: 2017,
    desarrollador: 'Nintendo',
    imagenPortada: 'https://images.unsplash.com/photo-1605648916319-cf082f7524a1?w=300&h=400&fit=crop',
    descripcion: 'Mario viaja por reinos coloridos en una aventura platformer.',
    completado: true,
    fechaCreacion: new Date('2024-02-28')
  }
];

export const reseniasMock = [
  {
    _id: 'r1',
    juegoId: '1',
    puntuacion: 5,
    textoReseña: 'Una obra maestra absoluta. La libertad que ofrece este juego es incomparable. Cada rincón del mapa esconde secretos y la exploración nunca se siente aburrida.',
    horasJugadas: 120,
    dificultad: 'Normal',
    recomendaria: true,
    fechaCreacion: new Date('2024-01-20'),
    fechaActualizacion: new Date('2024-01-20')
  },
  {
    _id: 'r2',
    juegoId: '2',
    puntuacion: 4,
    textoReseña: 'Extremadamente desafiante pero gratificante. El diseño de mundo es espectacular, aunque la curva de dificultad puede ser frustrante al inicio.',
    horasJugadas: 85,
    dificultad: 'Difícil',
    recomendaria: true,
    fechaCreacion: new Date('2024-02-25'),
    fechaActualizacion: new Date('2024-02-25')
  },
  {
    _id: 'r3',
    juegoId: '3',
    puntuacion: 5,
    textoReseña: 'La historia es emocionante y la relación entre padre e hijo está perfectamente desarrollada. Los combates son fluidos y satisfactorios.',
    horasJugadas: 45,
    dificultad: 'Normal',
    recomendaria: true,
    fechaCreacion: new Date('2024-03-15'),
    fechaActualizacion: new Date('2024-03-15')
  },
  {
    _id: 'r4',
    juegoId: '1',
    puntuacion: 5,
    textoReseña: 'Después de 120 horas sigo encontrando cosas nuevas. La física y los puzzles ambientales son geniales.',
    horasJugadas: 120,
    dificultad: 'Fácil',
    recomendaria: true,
    fechaCreacion: new Date('2024-01-25'),
    fechaActualizacion: new Date('2024-01-25')
  }
];