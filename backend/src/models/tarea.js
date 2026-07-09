const pool = require('../config/db');

// Crear tabla si no existe
const crearTabla = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS tareas (
      id SERIAL PRIMARY KEY,
      titulo VARCHAR(100) NOT NULL,
      descripcion TEXT,
      estado VARCHAR(20) DEFAULT 'pendiente',
      fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await pool.query(query);
  console.log('Tabla tareas lista');
};

crearTabla();

module.exports = pool;