import React, { useState, useEffect, setPage } from "react";
import "./cssPerfil.css";
import "./general.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const Perfil = () => {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);

  useEffect(() => {
    // 🔹 Recuperar usuario logueado
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      alert("Debes iniciar sesión primero");
      window.location.href = "/login";
      return;
    }
    setUser(storedUser);

    // 🔹 Cargar publicaciones
    const fetchPosts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/posts/user/${storedUser.id}`);
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error("Error al cargar publicaciones:", error);
      }
    };

    // 🔹 Cargar seguidores
    const fetchFollowers = async () => {
      try {
        const res = await fetch(`${API_URL}/api/users/${storedUser.id}`);
        const data = await res.json();
        if (data && data.followers) {
          setFollowersCount(data.followers.length);
        }
      } catch (error) {
        console.error("Error al cargar seguidores:", error);
      }
    };

    // 🔹 Cargar seguidos
    const fetchFollowing = async () => {
      try {
        const res = await fetch(`${API_URL}/api/users/${storedUser.id}/following`);
        const data = await res.json();
        setFollowingCount(data.length);
      } catch (error) {
        console.error("Error al cargar seguidos:", error);
      }
    };

    fetchPosts();
    fetchFollowers();
    fetchFollowing();
  }, []);

  if (!user) return <p>Cargando usuario...</p>;

  return (
    <div className="perfil-container">
      {/* HEADER */}
      <header className="perfil-header">
        <div className="app-navbar">
          <div className="home-button">
            <span>HOME</span>
          </div>
          <div className="settings-icon">⚙️</div>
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
                <span className="numero">{followersCount}</span>
                <span className="etiqueta">Seguidores</span>
              </div>
              <div className="contador-item">
                <span className="numero">{followingCount}</span>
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

      {/* GRILLA DE POSTS */}
      <section className="perfil-grid">
        {posts.length > 0 ? (
          posts.map((post, index) => (
            <div
              key={post._id}
              className="post-item"
              style={{ "--delay": `${0.1 * (index + 1)}s` }}
            >
              <img
                src={
                  post.url_imagen
                    ? `${API_URL}${post.url_imagen}`
                    : "https://via.placeholder.com/300"
                }
                alt={post.titulo}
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
        <div className="footer-icon" onClick={() => setPage("home")}>🏠</div>
        <div className="footer-icon" onClick={() => setPage("search")}>🔍</div>
        <div className="footer-icon center" onClick={() => setPage("post")}>➕</div>
        <div className="footer-icon" onClick={() => setPage("reels")}>🎞️</div>
        <div className="footer-icon" onClick={() => setPage("perfil")}>👤</div>
      </footer>
    </div>
  );
};

export default Perfil;
