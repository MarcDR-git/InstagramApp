import React, { useState } from 'react';
import './cssLogin.css';

function Login() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [shakeField, setShakeField] = useState(''); // campo que hace shake

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const triggerShake = (field) => {
    setShakeField(field);
    setTimeout(() => setShakeField(''), 300); // Quitar clase después de animación
  };

  const handleLogin = () => {
    setError('');

    if (!formData.username.trim()) {
      setError('El campo "username" no puede estar vacío.');
      triggerShake('username');
      return;
    }

    if (!formData.password) {
      setError('El campo "password" no puede estar vacío.');
      triggerShake('password');
      return;
    }

    // Login simulado
    console.log('Login:', formData);
    alert('Login exitoso');

    setFormData({ username: '', password: '' });
  };

  return (
    <div className="register-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>Username</label>
        <input
          name="username"
          type="text"
          value={formData.username}
          onChange={handleChange}
          className={`input-field ${shakeField === 'username' ? 'shake' : ''}`}
        />

        <label>Password</label>
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          className={`input-field ${shakeField === 'password' ? 'shake' : ''}`}
        />

        <button type="button" onClick={handleLogin}>Login</button>
      </form><br/>

      <div className="error_logs" style={{ color: 'red' }}>{error}</div>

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

export default Login;
