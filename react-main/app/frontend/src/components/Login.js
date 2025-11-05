import React, { useState } from 'react';
import './cssLogin.css';
import Register from './Register';
import './general.css';


function Login() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [shakeField, setShakeField] = useState('');
  const [showRegister, setShowRegister] = useState(false);

  // URL del backend según entorno
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const triggerShake = (field) => { setShakeField(field); setTimeout(() => setShakeField(''), 300); };

  const handleLogin = async () => {
    setError('');

    if (!formData.username.trim()) { setError('El campo "username" no puede estar vacío.'); triggerShake('username'); return; }
    if (!formData.password) { setError('El campo "password" no puede estar vacío.'); triggerShake('password'); return; }

    try {
      // Hacemos fetch al endpoint de login
      const response = await fetch(`${API_URL}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.username, // asumimos que login usa email como en backend
          password: formData.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Credenciales incorrectas');
        return;
      }

      // Login correcto
      // 🔹 Guardar datos del usuario en localStorage
      localStorage.setItem('user', JSON.stringify(data.user));

      alert(`Login exitoso 👏 Bienvenido ${data.user.username}`);
      setFormData({ username: '', password: '' });

      // 🔹 Redirigir al perfil
      window.location.href = '/perfil'; // Cambia si usas React Router
    } catch (err) {
      console.error(err);
      setError('No se pudo conectar con el servidor.');
    }
  };

  if (showRegister) return <Register />;

  return (
    <div className="register-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>Username / Email</label>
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
      </form>

      {error && <div style={{ color: 'red' }}>{error}</div>}

      <p className="register-link" style={{color:'black'}}>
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