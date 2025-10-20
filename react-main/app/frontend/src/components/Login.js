import React, { useState } from 'react';
import './cssLogin.css';
import Register from './Register'; // 👈 Importamos directamente el componente

function Login() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [shakeField, setShakeField] = useState('');
  const [showRegister, setShowRegister] = useState(false); // 👈 Nueva variable

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const triggerShake = (field) => {
    setShakeField(field);
    setTimeout(() => setShakeField(''), 300);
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

    console.log('Login:', formData);
    alert('Login exitoso');
    setFormData({ username: '', password: '' });
  };

  // 👇 Si el usuario elige registrarse, renderizamos el otro componente
  if (showRegister) {
    return <Register />;
  }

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

      {/* 🔹 Aquí cambiamos el enlace para mostrar Register sin router */}
      <p className="register-link">
        ¿No tienes aún una cuenta?{' '}
        <button
          onClick={() => setShowRegister(true)}
          style={{
            color: '#007bff',
            background: 'none',
            border: 'none',
            textDecoration: 'underline',
            cursor: 'pointer'
          }}
        >
          Regístrate
        </button>
      </p>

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

