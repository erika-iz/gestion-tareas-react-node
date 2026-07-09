const express = require('express');
const cors = require('cors');
require('dotenv').config();
const tareasRutas = require('./routes/tareas');

const app = express();
const PUERTO = process.env.PORT || 4000;

// Configuraciones
app.use(cors()); // Permite conexion con el frontend
app.use(express.json()); // Entiende datos en formato JSON

// Usar las rutas
app.use('/api/tareas', tareasRutas);

// Levantar servidor
app.listen(PUERTO, () => {
  console.log(`Servidor corriendo en http://localhost:${PUERTO}`);
});