import React, { useState } from 'react';
import './cssRegister.css';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [shakeField, setShakeField] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const triggerShake = (field) => {
    setShakeField(field);
    setTimeout(() => setShakeField(''), 300); // Quitar clase después de la animación
  };

  const handleRegister = () => {
    setError('');

    if (!formData.username.trim()) {
      setError('El campo username no puede estar vacío.');
      triggerShake('username');
      return;
    }

    if (!formData.email.trim()) {
      setError('El campo email no puede estar vacío.');
      triggerShake('email');
      return;
    }

    if (!formData.password) {
      setError('La contraseña no puede estar vacía.');
      triggerShake('password');
      return;
    }

    if (!formData.confirmPassword) {
      setError('La confirmación de contraseña no puede estar vacía.');
      triggerShake('confirmPassword');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden.');
      triggerShake('password');
      triggerShake('confirmPassword');
      return;
    }

    console.log('Usuario registrado:', formData);
    alert('Registro exitoso');
    setFormData({ username: '', email: '', password: '', confirmPassword: '' });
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

export default Register;
