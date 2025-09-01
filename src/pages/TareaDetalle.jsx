import React from 'react';
import { useParams } from 'react-router-dom';
import './TareaDetalle.css';

function TareaDetalle() {
  const { id } = useParams();

  return (
    <div className="detalle-container">
      <h2>Detalle de Tarea</h2>
      <p>Mostrando detalles de la tarea con ID: {id}</p>
    </div>
  );
}

export default TareaDetalle;
