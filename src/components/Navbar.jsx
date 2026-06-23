import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();

  const links = [
    { to: '/', label: 'Inicio' },
    { to: '/clima', label: '🌤 Clima' },
    { to: '/about', label: 'Nosotros' },
    { to: '/contact', label: 'Contacto' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">⛅ WeatherApp</div>
      <ul className="navbar-links">
        {links.map(link => (
          <li key={link.to}>
            <Link
              to={link.to}
              className={location.pathname === link.to ? 'active' : ''}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}