import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <h1>Bienvenido al Gestor de Tareas</h1>
      <p>Usá el menú para ver o crear tareas.</p>
      <Link to="/tareas">Ir a la lista de tareas</Link>
    </div>
  );
}

export default Home;
