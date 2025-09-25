// src/pages/Servicios.js
import React, { useRef } from 'react';
import Hero from '../components/Hero';
import Card from '../components/Card';
import Button from '../components/Button';

const servicios = [
  { icono: '🛠️', titulo: 'Desarrollo Web', descripcion: 'Sitios modernos y rápidos', color: '#007bff' },
  { icono: '📱', titulo: 'Apps Móviles', descripcion: 'iOS y Android', color: '#28a745' },
  { icono: '🎨', titulo: 'Diseño UI/UX', descripcion: 'Experiencias atractivas', color: '#17a2b8' },
  { icono: '☁️', titulo: 'Cloud', descripcion: 'Infraestructura escalable', color: '#ffc107' },
  { icono: '🔒', titulo: 'Seguridad', descripcion: 'Protección de datos', color: '#dc3545' },
  { icono: '📊', titulo: 'Analítica', descripcion: 'Datos que importan', color: '#6c757d' },
];

const Servicios = () => {
  const serviciosRef = useRef(null);

  const handleScroll = () => {
    serviciosRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Hero
        titulo="Nuestros Servicios"
        descripcion="Soluciones digitales para tu negocio"
      />
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <Button texto="Ver Servicios" color="#007bff" tamaño="lg" enlace="#" onClick={handleScroll} />
      </div>

      <div ref={serviciosRef} style={{ padding: '40px', textAlign: 'center', justifyContent: 'center' ,alignItems: 'center', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {servicios.map((s, i) => (
          <Card key={i} {...s} />
        ))}
        <Button texto="Contáctanos" color="#007bff" tamaño="lg" enlace="/contacto" />
      </div>
    </>
  );
};

export default Servicios;
