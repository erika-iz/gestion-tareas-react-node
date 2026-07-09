const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Probar conexión
pool.connect()
  .then(() => console.log('Conectado a PostgreSQL correctamente'))
  .catch(err => console.error('Error al conectar:', err));

module.exports = pool;