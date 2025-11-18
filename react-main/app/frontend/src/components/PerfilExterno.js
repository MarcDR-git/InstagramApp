import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import "./cssPerfil.css";
import "./general.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const PerfilExterno = () => {
  const { id } = useParams(); // ID del usuario externo desde la URL
  const navigate = useNavigate();

  // Estados principales
  const [posts, setPosts] = useState([]); 
  const [user, setUser] = useState(null); 
  const [followersCount, setFollowersCount] = useState(0); 
  const [followingCount, setFollowingCount] = useState(0); 

  // Cargar datos del usuario y sus posts
  useEffect(() => {
    if (!id) {
      navigate("/search");
      return;
    }

    fetchUserData(id);
    fetchPosts(id);
  }, [id]);

  // Obtener datos del usuario
  const fetchUserData = async (userId) => {
    try {
      const res = await fetch(`${API_URL}/api/users/${userId}`);
      const data = await res.json();

      if (res.ok) {
        setUser(data);
        setFollowersCount(data.followersCount || 0);
        setFollowingCount(data.followingCount || 0);
      }
    } catch (error) {
      console.error("Error al cargar datos del usuario:", error);
    }
  };

  // Obtener los posts del usuario
  const fetchPosts = async (userId) => {
    try {
      const res = await fetch(`${API_URL}/api/posts/user/${userId}`);
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error("Error al cargar posts:", error);
    }
  };

  // Mostrar "Cargando..."
  if (!user) return <p>Cargando perfil...</p>;

  return (
    <div className="perfil-container">
      {/* HEADER */}
      <header className="perfil-header">
        {/* Botón de volver y nombre de usuario */}
        <div className="app-navbar">
          <button
            className="btn-volver"
            onClick={() => navigate(-1)}
            style={{
              background: "none",
              border: "none",
              color: "white",
              fontSize: "1.2rem",
              cursor: "pointer",
              marginRight: "10px",
            }}
          >
            ←
          </button>
          <h2>@{user.username}</h2>
        </div>

        {/* Información superior del usuario */}
        <div className="header-top">
          {/* Foto de perfil */}
          <div className="foto-perfil-wrapper">
            <img
              src={user.profileImage || "/avatar/default.png"}
              alt={user.username}
              className="foto-perfil"
            />
          </div>

          {/* Datos del usuario*/}
          <div className="datos-usuario">
            <span className="nombre-texto">{user.name || user.username}</span>
            <p className="descripcion-texto">{user.description || "Perfil público"}</p>

            {/* Contadores de posts, seguidores y seguidos */}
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
          </div>
        </div>
      </header>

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
          <p className="sin-posts">Este usuario aún no tiene publicaciones</p>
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

export default PerfilExterno;
