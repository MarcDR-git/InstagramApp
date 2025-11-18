import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './cssLogin.css';
import './general.css';

function Login() {
  // Formulario
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [shakeField, setShakeField] = useState('');
  const navigate = useNavigate();

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  // Actualizar estado al escribir en los inputs
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Activar animación
  const triggerShake = (field) => {
    setShakeField(field);
    setTimeout(() => setShakeField(''), 300);
  };

  // Login
  const handleLogin = async () => {
    setError('');

    // Validaciones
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

    try {
      // Llamada a la API para login
      const response = await fetch(`${API_URL}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.username,
          password: formData.password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Credenciales incorrectas');
        return;
      }

      // Login exitoso
      localStorage.setItem('user', JSON.stringify(data.user));
      alert(`Login exitoso 👏 Bienvenido ${data.user.username}`);
      setFormData({ username: '', password: '' });

      navigate('/perfil');
    } catch (err) {
      console.error(err);
      setError('No se pudo conectar con el servidor.');
    }
  };

  return (
    <div className="register-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        {/* Input para username y email */}
        <label>Username / Email</label>
        <input
          name="username"
          type="text"
          value={formData.username}
          onChange={handleChange}
          className={`input-field ${shakeField === 'username' ? 'shake' : ''}`} 
        />

        {/* Input para password */}
        <label>Password</label>
        <input
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          className={`input-field ${shakeField === 'password' ? 'shake' : ''}`}
        />

        {/* Botón de login */}
        <button type="button" onClick={handleLogin}>Login</button>
      </form>

      {/* Mostrar error si existe */}
      {error && <div style={{ color: 'red' }}>{error}</div>}

      {/* Link para registrarse */}
      <p className="register-link" style={{color:'black'}}>
        ¿No tienes aún una cuenta?{' '}
        <button
          onClick={() => navigate('/register')} 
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

      {/* Términos y condiciones */}
      <p className="terms">
        Al iniciar sesión aceptas los{' '}
        <a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>
          Términos y Condiciones
        </a>{' '}
        de la plataforma.
      </p>

      {/* Footer */}
      <footer>© 2025 Instagram</footer>
    </div>
  );
}

export default Login;
