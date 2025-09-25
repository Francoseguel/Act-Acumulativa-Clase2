// src/pages/Blog.js
import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';

const articulos = [
  { icono: '📰', titulo: 'Tendencias 2025', descripcion: 'Lo último en tecnología', color: '#f8f9fa' },
  { icono: '💡', titulo: 'Ideas Creativas', descripcion: 'Cómo innovar en tu negocio', color: '#f8f9fa' },
  { icono: '🚀', titulo: 'Startups', descripcion: 'Historias de éxito', color: '#f8f9fa' },
];

const Blog = () => (
  <div style={{ padding: '40px', textAlign: 'center', justifyContent: 'center' ,alignItems: 'center', display: 'flex', flexWrap: 'wrap'}}>
    <h2>Blog</h2>
    {articulos.map((a, i) => (
      <div key={i}>
        <Card {...a} />
        <Button texto="Leer más" color="#6c757d" tamaño="sm" enlace={`/blog/${i}`} />
      </div>
    ))}
  </div>
);

export default Blog;
