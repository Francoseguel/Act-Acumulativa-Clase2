// src/pages/Portafolio.js
import React from 'react';
import Hero from '../components/Hero';
import Card from '../components/Card';

const proyectos = [
  { icono: '🌐', titulo: 'E-commerce', descripcion: 'Tienda online con React', color: '#dee2e6' },
  { icono: '📸', titulo: 'Galería Fotográfica', descripcion: 'Diseño visual impactante', color: '#dee2e6' },
  { icono: '🏨', titulo: 'Booking App', descripcion: 'Reservas en tiempo real', color: '#dee2e6' },
];

const Portafolio = () => (
  <>
    <Hero
      titulo="Portafolio"
      descripcion="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    />
    <div style={{ padding: '40px', textAlign: 'center', justifyContent: 'center' ,alignItems: 'center', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
      {proyectos.map((p, i) => (
        <Card key={i} {...p} />
      ))}
    </div>
  </>
);

export default Portafolio;
