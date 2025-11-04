import React from "react";
import "./Search.css";

function Search({ setPage }) {
  return (
    <div className="buscador-container">
      {/* HEADER */}
      <header className="buscador-header">
        <div className="back-icon" onClick={() => setPage("home")}>←</div>
        <input type="text" placeholder="Buscar" className="input-buscar" />
      </header>

      {/* RECIENTES */}
      <section className="recientes-section">
        <div className="recientes-top">
          <h3>Recientes</h3>
          <span className="ver-todo">Ver todo</span>
        </div>

        <div className="reciente-item">
          <div className="reciente-foto"></div>
          <div className="reciente-info">
            <span className="usuario">@NicoMatEric</span>
            <span className="nombre">NicoMatEric</span>
          </div>
          <div className="cerrar">✕</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="perfil-footer">
        <div className="footer-icon" onClick={() => setPage("home")}>🏠</div>
        <div className="footer-icon activa" onClick={() => setPage("search")}>🔍</div>
        <div className="footer-icon" onClick={() => setPage("post")}>➕</div>
        <div className="footer-icon" onClick={() => setPage("reels")}>🎞️</div>
        <div className="footer-icon" onClick={() => setPage("perfil")}>👤</div>
      </footer>
    </div>
  );
}

export default Search;