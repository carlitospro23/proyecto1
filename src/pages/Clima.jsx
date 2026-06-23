import React, { useState } from 'react';
import './Clima.css';

const API_KEY = process.env.REACT_APP_WEATHER_KEY;

export default function Clima() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
      );
      if (!res.ok) throw new Error('Ciudad no encontrada');
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') fetchWeather();
  };

  return (
    <div className="clima-page">
      <h2>🌤 Consultar Clima</h2>
      <p className="subtitle">Escribe el nombre de una ciudad</p>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Ej: Culiacán, México, Madrid..."
          value={city}
          onChange={e => setCity(e.target.value)}
          onKeyDown={handleKey}
        />
        <button onClick={fetchWeather}>Buscar</button>
      </div>

      {loading && <div className="loading">Cargando...</div>}
      {error && <div className="error">⚠️ {error}</div>}

      {weather && (
        <div className="weather-card">
          <div className="weather-header">
            <div>
              <h3>{weather.name}, {weather.sys.country}</h3>
              <p className="description">{weather.weather[0].description}</p>
            </div>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
            />
          </div>

          <div className="temp-main">{Math.round(weather.main.temp)}°C</div>

          <div className="weather-grid">
            <div className="w-stat">
              <span>🌡️ Sensación</span>
              <strong>{Math.round(weather.main.feels_like)}°C</strong>
            </div>
            <div className="w-stat">
              <span>💧 Humedad</span>
              <strong>{weather.main.humidity}%</strong>
            </div>
            <div className="w-stat">
              <span>🌬️ Viento</span>
              <strong>{(weather.wind.speed * 3.6).toFixed(1)} km/h</strong>
            </div>
            <div className="w-stat">
              <span>👁️ Visibilidad</span>
              <strong>{(weather.visibility / 1000).toFixed(1)} km</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}