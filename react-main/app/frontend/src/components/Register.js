import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";

import './cssRegister.css';
import './general.css';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [shakeField, setShakeField] = useState('');
  const navigate = useNavigate();

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const triggerShake = (field) => {
    setShakeField(field);
    setTimeout(() => setShakeField(''), 300);
  };

  const handleRegister = async () => {
    setError('');
    setSuccess('');

    if (!formData.username.trim()) {
      setError('Username vacío');
      triggerShake('username');
      return;
    }
    if (!formData.email.trim()) {
      setError('Email vacío');
      triggerShake('email');
      return;
    }
    if (!formData.password) {
      setError('Contraseña vacía');
      triggerShake('password');
      return;
    }
    if (!formData.confirmPassword) {
      setError('Confirmación vacía');
      triggerShake('confirmPassword');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Contraseñas no coinciden');
      triggerShake('password');
      triggerShake('confirmPassword');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password
        })
      });

      let data;
      try {
        data = await response.json();
      } catch (jsonErr) {
        console.error("Error parseando JSON:", jsonErr);
        console.error("Respuesta del servidor (texto):", await response.text());
        throw new Error("Respuesta del servidor no es JSON");
      }

      if (!response.ok) {
        setError(data.message || 'Error en el registro');
      } else {
        setSuccess('Registro exitoso ✅');
        setFormData({ username: '', email: '', password: '', confirmPassword: '' });

        // ⭐ REDIRECCIÓN A LA RAIZ DESPUÉS DE REGISTRO COMPLETO
        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
    } catch (err) {
      setError('Error real: ' + err.message);
      console.error("Error completo:", err);
    }
  };

  return (
    <div className="register-container">
      <h2>Registro</h2>

      <form onSubmit={(e) => e.preventDefault()}>
        <label>Username</label>
        <input
          name="username"
          value={formData.username}
          onChange={handleChange}
          className={`input-field ${shakeField === 'username' ? 'shake' : ''}`}
        />

        <label>Email</label>
        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`input-field ${shakeField === 'email' ? 'shake' : ''}`}
        />

        <label>Password</label>
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          className={`input-field ${shakeField === 'password' ? 'shake' : ''}`}
        />

        <label>Confirm Password</label>
        <input
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          className={`input-field ${shakeField === 'confirmPassword' ? 'shake' : ''}`}
        />

        <button type="button" onClick={handleRegister}>Registrarse</button>
      </form>

      {error && <div style={{ color: 'red' }}>{error}</div>}
      {success && <div style={{ color: 'green' }}>{success}</div>}

      <p className="terms">
        Al iniciar sesión aceptas los{' '}
        <a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>
          Términos y Condiciones
        </a>{' '}
        de la plataforma.
      </p>

      <footer>© 2025 Instagram</footer>
    </div>
  );
}

export default Register;
