// src/components/Hero.js
import React from 'react';
import './Hero.css'; // Opcional para estilos personalizados

const Hero = ({ titulo, descripcion, imagen }) => (
  <div className="hero" style={{ backgroundImage: `url(${imagen})` }}>
    <div className="hero-content text-white text-center p-5">
      <h1>{titulo}</h1>
      <p>{descripcion}</p>
    </div>
  </div>
);

export default Hero;
