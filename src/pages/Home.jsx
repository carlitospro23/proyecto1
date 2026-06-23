import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Consulta el clima<br /><span>en tiempo real</span></h1>
        <p>Ingresa cualquier ciudad del mundo y obtén temperatura, humedad, viento y más al instante.</p>
        <Link to="/clima" className="hero-btn">Buscar clima →</Link>
      </div>

      <div className="features">
        {[
          { icon: '🌡️', title: 'Temperatura', desc: 'Datos actuales en °C con sensación térmica.' },
          { icon: '💧', title: 'Humedad', desc: 'Porcentaje de humedad relativa del aire.' },
          { icon: '🌬️', title: 'Viento', desc: 'Velocidad y dirección del viento en km/h.' },
          { icon: '🌍', title: 'Mundial', desc: 'Cualquier ciudad del planeta, disponible 24/7.' },
        ].map(f => (
          <div className="feature-card" key={f.title}>
            <span>{f.icon}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}