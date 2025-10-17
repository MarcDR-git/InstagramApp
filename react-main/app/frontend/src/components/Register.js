// src/Register.js
import React, { useState } from 'react';
import './cssRegister.css'; // asegúrate de tener este archivo en src/ o ajustar ruta

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = () => {
    // Validaciones simples
    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    // Aquí iría tu lógica de registro (fetch/axios a backend)
    console.log('Registrando usuario:', formData);
    setError('');
    alert('Usuario registrado con éxito (demo)');
  };

  return (
    <div className="register-container">
      <h2>Registro</h2>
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

        <label htmlFor="email">Email</label>
        <input 
          type="email" 
          id="email" 
          name="email" 
          value={formData.email} 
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

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input 
          type="password" 
          id="confirmPassword" 
          name="confirmPassword" 
          value={formData.confirmPassword} 
          onChange={handleChange} 
          required 
        />

        <button type="button" onClick={handleRegister}>Registrarse</button>
      </form>

      {/* Línea dinámica de errores */}
      <div className="error_logs">{error}</div>

      <p className="terms">
        Al registrarte, aceptas los{' '}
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
