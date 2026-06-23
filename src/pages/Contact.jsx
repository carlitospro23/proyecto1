import React, { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <div className="contact-page">
      <h2>Contacto</h2>
      <p className="contact-sub">¿Tienes alguna pregunta o sugerencia?</p>

      {sent ? (
        <div className="success-msg">
          ✅ ¡Mensaje enviado! Gracias, {form.name}.
        </div>
      ) : (
        <div className="contact-form">
          <div className="form-group">
            <label>Nombre</label>
            <input name="name" placeholder="Tu nombre" value={form.name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Correo</label>
            <input name="email" type="email" placeholder="correo@ejemplo.com" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Mensaje</label>
            <textarea name="message" rows="5" placeholder="Escribe tu mensaje..." value={form.message} onChange={handleChange} />
          </div>
          <button className="submit-btn" onClick={handleSubmit}>Enviar mensaje</button>
        </div>
      )}
    </div>
  );
}