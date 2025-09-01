import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Tareas.css';

function Tareas() {
  const [tareas, setTareas] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTareas([
        { id: 1, titulo: 'Estudiar React' },
        { id: 2, titulo: 'Entregar TP' },
      ]);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="tareas-container">
      <h2>Lista de Tareas</h2>
      {tareas.length === 0 ? (
        <p>Cargando tareas...</p>
      ) : (
        <ul>
          {tareas.map((tarea) => (
            <li key={tarea.id}>
              <Link to={`/tarea/${tarea.id}`}>{tarea.titulo}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Tareas;
