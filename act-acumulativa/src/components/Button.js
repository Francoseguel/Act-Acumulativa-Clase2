// src/components/Button.js
import React from 'react';

const Button = ({ texto, color, tamaño, enlace, onClick }) => {
  const estilos = {
    backgroundColor: color || '#007bff',
    padding: tamaño === 'lg' ? '12px 24px' : tamaño === 'sm' ? '6px 12px' : '10px 20px',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    textDecoration: 'none',
    display: 'inline-block',
    marginTop: '10px',
    cursor: 'pointer'
  };

  return (
    <a href={enlace} style={estilos} onClick={onClick}>
      {texto}
    </a>
  );
};

export default Button;
