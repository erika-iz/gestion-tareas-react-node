import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:4000/api/tareas';

function App() {
  const [tareas, setTareas] = useState([]);
  const [formulario, setFormulario] = useState({ titulo: '', descripcion: '' });
  const [editando, setEditando] = useState(null);

  const cargarTareas = async () => {
    try {
      const res = await axios.get(API_URL);
      setTareas(res.data);
    } catch (err) {
      console.error('Error al cargar:', err);
    }
  };

  useEffect(() => { cargarTareas(); }, []);

  const cambio = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const guardar = async (e) => {
    e.preventDefault();
    try {
      if (editando) {
        await axios.put(`${API_URL}/${editando}`, { ...formulario, estado: 'pendiente' });
        setEditando(null);
      } else {
        await axios.post(API_URL, formulario);
      }
      setFormulario({ titulo: '', descripcion: '' });
      cargarTareas();
    } catch (err) {
      console.error('Error al guardar:', err);
    }
  };

  const editar = (tarea) => {
    setFormulario({ titulo: tarea.titulo, descripcion: tarea.descripcion });
    setEditando(tarea.id);
  };

  const cambiarEstado = async (id, actual) => {
    await axios.put(`${API_URL}/${id}`, { estado: actual === 'pendiente' ? 'completada' : 'pendiente' });
    cargarTareas();
  };

  const eliminar = async (id) => {
    if (window.confirm('¿Eliminar esta tarea?')) {
      await axios.delete(`${API_URL}/${id}`);
      cargarTareas();
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem', fontFamily: 'Arial' }}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>📋 Gestión de Tareas</h1>

      <form onSubmit={guardar} style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <h3>{editando ? '✏️ Editar Tarea' : '➕ Nueva Tarea'}</h3>
        <div style={{ marginBottom: '1rem' }}>
          <label>Título:</label>
          <input
            type="text"
            name="titulo"
            value={formulario.titulo}
            onChange={cambio}
            required
            style={{ width: '100%', padding: '0.6rem', marginTop: '0.3rem', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Descripción:</label>
          <textarea
            name="descripcion"
            value={formulario.descripcion}
            onChange={cambio}
            rows="3"
            style={{ width: '100%', padding: '0.6rem', marginTop: '0.3rem', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
        <button type="submit" style={{ padding: '0.7rem 1.5rem', background: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {editando ? 'Actualizar' : 'Guardar'}
        </button>
        {editando && (
          <button type="button" onClick={() => { setEditando(null); setFormulario({ titulo: '', descripcion: '' }); }}
            style={{ marginLeft: '0.8rem', padding: '0.7rem 1.5rem', background: '#95a5a6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Cancelar
          </button>
        )}
      </form>

      <h3>📝 Mis Tareas</h3>
      {tareas.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#7f8c8d', padding: '2rem' }}>No hay tareas aún</p>
      ) : (
        tareas.map(t => (
          <div key={t.id} style={{ border: '1px solid #ddd', borderRadius: '6px', padding: '1.2rem', marginBottom: '1rem', background: t.estado === 'completada' ? '#f0f9f4' : 'white' }}>
            <h4 style={{ margin: '0 0 0.5rem 0', textDecoration: t.estado === 'completada' ? 'line-through' : 'none' }}>{t.titulo}</h4>
            <p style={{ margin: '0 0 1rem 0', color: '#555' }}>{t.descripcion || 'Sin descripción'}</p>
            <p style={{ fontSize: '0.9rem', color: '#888' }}>Estado: <strong>{t.estado}</strong> • {new Date(t.fecha_creacion).toLocaleString()}</p>
            <div>
              <button onClick={() => cambiarEstado(t.id, t.estado)} style={{ marginRight: '0.6rem', padding: '0.4rem 0.9rem', background: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                {t.estado === 'pendiente' ? 'Completar' : 'Pendiente'}
              </button>
              <button onClick={() => editar(t)} style={{ marginRight: '0.6rem', padding: '0.4rem 0.9rem', background: '#f39c12', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Editar
              </button>
              <button onClick={() => eliminar(t.id)} style={{ padding: '0.4rem 0.9rem', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Eliminar
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default App;