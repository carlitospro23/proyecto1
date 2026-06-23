import React from 'react';
import './About.css';

export default function About() {
  return (
    <div className="about-page">
      <h2>Sobre Nosotros</h2>
      <p className="about-intro">
        WeatherApp es un proyecto desarrollado como práctica de desarrollo web del lado del cliente,
        usando React y consumiendo APIs públicas en tiempo real.
      </p>

      <div className="about-cards">
        <div className="about-card">
          <h3>🎯 Objetivo</h3>
          <p>Aprender a construir aplicaciones web modernas con React, componentes reutilizables y consumo de APIs REST.</p>
        </div>
        <div className="about-card">
          <h3>🛠️ Tecnologías</h3>
          <ul>
            <li>React 18</li>
            <li>React Router DOM</li>
            <li>OpenWeatherMap API</li>
            <li>CSS personalizado</li>
          </ul>
        </div>
        <div className="about-card">
          <h3>👨‍💻 Desarrollado por</h3>
          <p>Estudiante de Desarrollo Web · 2025</p>
        </div>
      </div>
    </div>
  );
}