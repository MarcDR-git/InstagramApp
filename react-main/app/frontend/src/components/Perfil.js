import React, { useEffect } from "react";
import "./Perfil.css";

function Perfil({ setPage }) {
  useEffect(() => {
    const tabs = document.querySelectorAll(".tab");
    const indicator = document.querySelector(".tab-indicator");

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => {
        document.querySelector(".tab.activa")?.classList.remove("activa");
        tab.classList.add("activa");
        indicator.style.transform = `translateX(${i * 100}%)`;
      });
    });
  }, []);

  return (
    <div className="perfil-container">
      <header className="perfil-header">
        <div className="app-navbar">
          <div className="home-button"><span>HOME</span></div>
          <div className="settings-icon">⚙️</div>
        </div>

        <div className="header-top">
          <div className="foto-perfil-wrapper">
            <div className="foto-perfil">FOTO</div>
          </div>

          <div className="datos-usuario">
            <h2 className="nombre-usuario">@NicoMatEric</h2>
            <span className="nombre-texto">NicoMatEric</span>

            <div className="contadores-grid">
              <div className="contador-item">
                <span className="numero">34</span>
                <span className="etiqueta">Publicaciones</span>
              </div>
              <div className="contador-item">
                <span className="numero">1200</span>
                <span className="etiqueta">Seguidores</span>
              </div>
              <div className="contador-item">
                <span className="numero">580</span>
                <span className="etiqueta">Seguidos</span>
              </div>
            </div>

            <p className="descripcion-texto">
              Esto es una versión beta, es una descripción
            </p>
          </div>
        </div>
      </header>

      <section className="destacadas-scroll">
        <div className="destacada-item">
          <div className="destacada-circulo">+</div>
          <span>Añadir</span>
        </div>
        <div className="destacada-item">
          <div className="destacada-circulo"></div>
          <span>Viajes</span>
        </div>
        <div className="destacada-item">
          <div className="destacada-circulo"></div>
          <span>Diseño</span>
        </div>
        <div className="destacada-item">
          <div className="destacada-circulo"></div>
          <span>Vida</span>
        </div>
      </section>

      <nav className="perfil-tabs">
        <button className="tab activa">Publicaciones</button>
        <button className="tab">Guardados</button>
        <button className="tab">Etiquetas</button>
        <div className="tab-indicator"></div>
      </nav>

      <section className="perfil-grid">
        <div className="post-item" style={{ "--delay": "0.1s" }}></div>
        <div className="post-item" style={{ "--delay": "0.2s" }}></div>
        <div className="post-item" style={{ "--delay": "0.3s" }}></div>
        <div className="post-item" style={{ "--delay": "0.4s" }}></div>
        <div className="post-item" style={{ "--delay": "0.5s" }}></div>
        <div className="post-item" style={{ "--delay": "0.6s" }}></div>
      </section>

      {/* ✅ Footer conectado */}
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

export default Perfil;
