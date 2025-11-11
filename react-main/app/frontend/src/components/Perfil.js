import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import "./cssPerfil.css";
import "./general.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const Perfil = () => {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);
  const [activeTab, setActiveTab] = useState("publicaciones"); // "publicaciones" o "etiquetas"

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      alert("Debes iniciar sesión primero");
      window.location.href = "/";
      return;
    }
    setUser(storedUser);

    fetchUserData(storedUser.id || storedUser._id);
    fetchPosts(storedUser.id || storedUser._id, "publicaciones");
  }, []);

  const fetchUserData = async (userId) => {
    try {
      const res = await fetch(`${API_URL}/api/users/${userId}`);
      const data = await res.json();
      if (data && data.followers) {
        setFollowersCount(data.followers.length);
        setFollowingCount(data.followingCount || 0);
      }
    } catch (error) {
      console.error("Error al cargar datos del usuario:", error);
    }
  };

  const fetchPosts = async (userId, tab) => {
    try {
      let url = "";
      if (tab === "publicaciones") {
        url = `${API_URL}/api/posts/user/${userId}`;
      } else if (tab === "etiquetas") {
        url = `${API_URL}/api/posts/tagged/${userId}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error("Error al cargar posts:", error);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (user) fetchPosts(user.id || user._id, tab);
  };

  const handleDelete = async (postId) => {
    if (!window.confirm("¿Seguro que quieres eliminar este post?")) return;

    try {
      const res = await fetch(`${API_URL}/api/posts/${postId}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        alert("Post eliminado ✅");
        setPosts(posts.filter((p) => p._id !== postId));
      } else {
        alert(data.message || "Error al eliminar el post");
      }
    } catch (err) {
      console.error(err);
      alert("Error al eliminar el post");
    }
  };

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
        <button
          className={`tab ${activeTab === "publicaciones" ? "activa" : ""}`}
          onClick={() => handleTabChange("publicaciones")}
        >
          Publicaciones
        </button>
        <button
          className={`tab ${activeTab === "etiquetas" ? "activa" : ""}`}
          onClick={() => handleTabChange("etiquetas")}
        >
          Etiquetas
        </button>
        <div className="tab-indicator"></div>
      </nav>

      {/* GRILLA DE POSTS */}
      <section className="perfil-grid">
        {posts.length > 0 ? (
          posts.map((post, index) => (
            <div
              key={post._id}
              className="post-item"
              style={{ "--delay": `${0.1 * (index + 1)}s`, position: "relative" }}
            >
              {/* Botón X solo si es tu publicación */}
              {activeTab === "publicaciones" && (
                <button
                  onClick={() => handleDelete(post._id)}
                  style={{
                    position: "absolute",
                    top: "5px",
                    right: "5px",
                    background: "rgba(255,0,0,0.8)",
                    color: "white",
                    border: "none",
                    borderRadius: "50%",
                    width: "20px",
                    height: "20px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    zIndex: 10,
                  }}
                  title="Eliminar post"
                >
                 
                </button>
              )}

              <img
                src={
                  post.imagenes && post.imagenes.length > 0
                    ? post.imagenes[0]
                    : "https://via.placeholder.com/300"
                }
                alt={post.titulo}
                className="post-img"
              />
            </div>
          ))
        ) : (
          <p className="sin-posts">
            {activeTab === "publicaciones"
              ? "No hay publicaciones aún"
              : "No estás etiquetado en ningún post"}
          </p>
        )}
      </section>

      {/* FOOTER */}
      <footer className="perfil-footer">
        <Link to="/home" className="footer-icon">🏠</Link>
        <Link to="/search" className="footer-icon">🔍</Link>
        <Link to="/post" className="footer-icon center">➕</Link>
        <Link to="/reels" className="footer-icon">🎞️</Link>
        <Link to="/perfil" className="footer-icon">👤</Link>
      </footer>
    </div>
  );
};

export default Perfil;
