const express = require('express');
const router = express.Router();
const pool = require('../models/tarea');

// Obtener todas las tareas
router.get('/', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM tareas ORDER BY fecha_creacion DESC');
    res.json(resultado.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Agregar nueva tarea
router.post('/', async (req, res) => {
  try {
    const { titulo, descripcion } = req.body;
    const query = 'INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2) RETURNING *';
    const valores = [titulo, descripcion];
    const resultado = await pool.query(query, valores);
    res.status(201).json(resultado.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar tarea
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, estado } = req.body;
    const query = `
      UPDATE tareas 
      SET titulo = $1, descripcion = $2, estado = $3 
      WHERE id = $4 RETURNING *
    `;
    const valores = [titulo, descripcion, estado, id];
    const resultado = await pool.query(query, valores);
    res.json(resultado.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar tarea
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM tareas WHERE id = $1', [id]);
    res.json({ mensaje: 'Tarea eliminada correctamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;