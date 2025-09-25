// src/components/Card.js
import React from 'react';

const Card = ({ icono, titulo, descripcion, color }) => (
  <div className={`card text-white bg-${color} mb-3`} style={{ maxWidth: '18rem' }}>
    <div className="card-header">{icono}</div>
    <div className="card-body">
      <h5 className="card-title">{titulo}</h5>
      <p className="card-text">{descripcion}</p>
    </div>
  </div>
);

export default Card;
