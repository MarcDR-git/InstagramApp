import React, { useState } from 'react';
import './cssSearch.css';
import './general.css';


function Search() {
  const [busqueda, setBusqueda] = useState('');
  const [recientes, setRecientes] = useState([
    { id: 1, usuario: '@NicoMatEric', nombre: 'NicoMatEric' }
  ]);

  const handleInputChange = (e) => setBusqueda(e.target.value);

  const limpiarReciente = (id) => {
    setRecientes(recientes.filter((item) => item.id !== id));
  };

  const verTodo = () => {
    alert('Mostrar todos los recientes (por implementar)');
  };

  return (
    <div className="buscador-container">
      
      {/* ENCABEZADO */}
      <header className="buscador-header">
        <div className="back-icon" onClick={() => window.history.back()}>←</div>
        <input
          type="text"
          placeholder="Buscar"
          className="input-buscar"
          value={busqueda}
          onChange={handleInputChange}
        />
      </header>

      {/* RECIENTES */}
      <section className="recientes-section">
        <div className="recientes-top">
          <h3>Recientes</h3>
          <span className="ver-todo" onClick={verTodo}>Ver todo</span>
        </div>

        {recientes.map((item) => (
          <div className="reciente-item" key={item.id}>
            <div className="reciente-foto"></div>
            <div className="reciente-info">
              <span className="usuario">{item.usuario}</span>
              <span className="nombre">{item.nombre}</span>
            </div>
            <div
              className="cerrar"
              onClick={() => limpiarReciente(item.id)}
              style={{ cursor: 'pointer' }}
            >
              ✕
            </div>
          </div>
        ))}
      </section>

        {/* FOOTER */}
        <footer className="perfil-footer">
  <div className="footer-icon" onClick={() => setPage("home")}>🏠</div>
  <div className="footer-icon" onClick={() => setPage("search")}>🔍</div> {/* ✅ corregido */}
  <div className="footer-icon center" onClick={() => setPage("post")}>➕</div>
  <div className="footer-icon" onClick={() => setPage("reels")}>🎞️</div>
  <div className="footer-icon" onClick={() => setPage("perfil")}>👤</div>
</footer>

    </div>
  );
}

export default Search;
