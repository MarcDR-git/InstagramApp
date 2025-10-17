// src/Login.js
import React, { useState } from 'react';
import './cssLogin.css'; // asegúrate de tener este archivo en src/ o ajustar ruta

function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const [error, setError] = useState('');

  // Manejar cambios en los inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Manejar el inicio de sesión
  const handleLogin = () => {
    const { username, password } = formData;

    if (!username || !password) {
      setError('Por favor, completa todos los campos.');
      return;
    }

    // Aquí iría la lógica real del login (por ejemplo, un fetch o axios al backend)
    console.log('Intentando iniciar sesión con:', formData);

    setError('');
    alert('Inicio de sesión exitoso (demo)');
  };

  return (
    <div className="register-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="username">Username</label>
        <input 
          type="text" 
          id="username" 
          name="username" 
          value={formData.username} 
          onChange={handleChange} 
          required 
        />

        <label htmlFor="password">Password</label>
        <input 
          type="password" 
          id="password" 
          name="password" 
          value={formData.password} 
          onChange={handleChange} 
          required 
        />

        <button type="button" onClick={handleLogin}>Login</button>
      </form>

      {/* Línea dinámica de errores */}
      <div className="error_logs">{error}</div>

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
