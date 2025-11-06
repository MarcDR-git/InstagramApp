import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./cssPerfil.css";
import "./general.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const Perfil = () => {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("Debes iniciar sesión primero");
      navigate("/login");
      return;
    }

    setUser(storedUser);

    const fetchPosts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/posts/user/${storedUser.id}`);
        if (!res.ok) throw new Error("Error al obtener publicaciones");
        const data = await res.json();
        setPosts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error al cargar publicaciones:", error);
      }
    };

    fetchPosts();
  }, [navigate]);

  if (!user) return <p className="sin-posts">Cargando usuario...</p>;

  return (
    <div className="perfil-container">
      {/* HEADER */}
      <header className="perfil-header">
        <div className="app-navbar">
        </div>

        <div className="header-top">
          <div className="foto-perfil-wrapper">
            <div className="foto-perfil">FOTO</div>
          </div>

          <div className="datos-usuario">
            <h2 className="nombre-usuario">@{user.username}</h2>
            <span className="nombre-texto">{user.email}</span>

            <div className="contadores-grid">
              <div className="contador-item">
                <span className="numero">{posts.length}</span>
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
              Esto es una versión beta, es una descripción.
            </p>
          </div>
        </div>
      </header>

      {/* DESTACADAS */}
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

      {/* TABS */}
      <nav className="perfil-tabs">
        <button className="tab activa">Publicaciones</button>
        <button className="tab">Guardados</button>
        <button className="tab">Etiquetas</button>
        <div className="tab-indicator"></div>
      </nav>

      {/* GRILLA */}
      <section className="perfil-grid">
        {posts.length > 0 ? (
          posts.map((post, index) => (
            <div
              key={post._id || index}
              className="post-item"
              style={{ "--delay": `${0.1 * (index + 1)}s` }}
            >
              <img
                src={
                  post.url_imagen
                    ? `${API_URL}${post.url_imagen}`
                    : "https://via.placeholder.com/300"
                }
                alt={post.titulo || "post"}
                className="post-img"
              />
            </div>
          ))
        ) : (
          <p className="sin-posts">No hay publicaciones aún</p>
        )}
      </section>

      {/* FOOTER */}
      <footer className="perfil-footer">
        <Link to="/" className="footer-icon">🏠</Link>
        <Link to="/search" className="footer-icon">🔍</Link>
        <Link to="/post" className="footer-icon center">➕</Link>
        <Link to="/reels" className="footer-icon">🎞️</Link>
        <Link to="/perfil" className="footer-icon">👤</Link>
      </footer>
    </div>
  );
};

export default Perfil;
