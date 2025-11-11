import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./cssHome.css";
import './general.css';


const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [likes, setLikes] = useState({});
  const heartsRef = useRef({});

  // 🔹 Cargar usuario y posts
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      alert("Debes iniciar sesión primero");
      window.location.href = "/login";
      return;
    }
    setUser(storedUser);

    const fetchPosts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/posts`);
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error("Error al cargar publicaciones:", error);
      }
    };

    fetchPosts();
  }, []);

  // ❤️ Toggle Like (actualiza base de datos y UI)
  const toggleLike = async (postId) => {
    if (!user) return;

    try {
      const res = await fetch(`${API_URL}/api/posts/${postId}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id }),
      });

      const data = await res.json();

      // Actualizar lista de posts localmente
      setPosts((prevPosts) =>
        prevPosts.map((p) =>
          p._id === postId
            ? {
                ...p,
                likes:
                  data.message === "Like añadido"
                    ? [...p.likes, user.id]
                    : p.likes.filter((id) => id !== user.id),
              }
            : p
        )
      );

      // Cambiar estado visual del botón
      setLikes((prev) => ({
        ...prev,
        [postId]: data.message === "Like añadido",
      }));
    } catch (err) {
      console.error("Error al hacer like:", err);
    }
  };

  // 💫 Efecto de corazón al doble click
  const handleDoubleClick = (id) => {
    const heart = heartsRef.current[id];
    if (!heart) return;
    heart.classList.add("show");
    toggleLike(id);
    setTimeout(() => heart.classList.remove("show"), 800);
  };

  const sharePost = (link) => {
    navigator.clipboard.writeText(link).then(() => alert("Link copiado"));
  };

  if (!user) return <p>Cargando usuario...</p>;

  return (
    <div className="app-container">
      {/* HEADER */}
      <div className="header-placeholder">
        <h1>Instagram</h1>
      </div>

      {/* FEED */}
      <div className="feed-container">
        {posts.length > 0 ? (
          posts.map((post, index) => (
            <div className="post-card" key={post._id}>
              <div className="post-header">
                <div className="user-avatar">
                  {post.user_id?.username?.charAt(0).toUpperCase() || "?"}
                </div>
                <div className="user-name">
                  @{post.user_id?.username || "usuario"}
                </div>
              </div>

              <div className="img-wrapper">
                {/* Imagen de la base de datos */}
                <img
                  className="post-img"
                  src={
                    post.url_imagen
                      ? `${API_URL}${post.url_imagen}`
                      : "https://via.placeholder.com/600"
                  }
                  alt={post.titulo}
                  onDoubleClick={() => handleDoubleClick(post._id)}
                />

                {/* Imagen generada (como antes) */}
                <img
                  className="post-img"
                  src={`https://picsum.photos/600/600?random=${index + 1}`}
                  alt={`Generada ${index + 1}`}
                />

                {/* Corazón de animación */}
                <div
                  className="heart-overlay"
                  ref={(el) => (heartsRef.current[post._id] = el)}
                >
                  ❤
                </div>
              </div>

              <div className="post-description">{post.contenido}</div>
              {post.hashtags && post.hashtags.length > 0 && (
    <div className="post-hashtags">
      {post.hashtags.map((tag, i) => (
        <span key={i} className="hashtag">
          #{tag}
        </span>
      ))}
    </div>
  )}
              <div className="post-footer">
                <button
                  className={`like-button ${
                    post.likes?.includes(user.id) ? "liked" : ""
                  }`}
                  onClick={() => toggleLike(post._id)}
                >
                  ❤ {post.likes?.length || 0}
                </button>
                <button onClick={() => sharePost(window.location.href)}>⤴</button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", marginTop: "2rem" }}>
            No hay publicaciones aún.
          </p>
        )}
      </div>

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

export default Home;
