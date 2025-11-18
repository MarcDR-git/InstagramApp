import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./cssReels.css";
import "./general.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function Reels() {
  const [posts, setPosts] = useState([]);
  const [liked, setLiked] = useState({});
  const [comments, setComments] = useState({});
  const [currentComment, setCurrentComment] = useState("");
  const [openCommentBox, setOpenCommentBox] = useState(null);
  const [user, setUser] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState({});
  const actionsRefs = useRef({});
  const commentBoxRefs = useRef({});

  useEffect(() => {
    // Verifica si hay usuario logueado
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      alert("Debes iniciar sesión primero");
      window.location.href = "/";
      return;
    }
    setUser(storedUser);

    // Carga los posts desde la API
    const fetchPosts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/posts`);
        const data = await res.json();
        setPosts(data);

        // Inicialización de comentarios por post
        const initialComments = {};
        data.forEach((p) => {
          initialComments[p._id] = p.comentarios || p.comments || [];
        });
        setComments(initialComments);

        // Inicializa el índice de cada carrusel en 0
        const initialIndex = {};
        data.forEach((p) => { initialIndex[p._id] = 0; });
        setCarouselIndex(initialIndex);
      } catch (error) {
        console.error("Error al cargar publicaciones:", error);
      }
    };

    fetchPosts();
  }, []);

  // Maneja los likes
  const toggleLike = async (postId) => {
    if (!user) return;

    try {
      const res = await fetch(`${API_URL}/api/posts/${postId}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id }),
      });

      const data = await res.json();

      // Actualiza el estado
      setPosts((prev) =>
        prev.map((p) =>
          p._id === postId
            ? {
                ...p,
                likes:
                  data.message === "Like añadido"
                    ? [...(p.likes || []), user.id]
                    : (p.likes || []).filter((id) => id !== user.id),
              }
            : p
        )
      );

      // Guarda el estado de like
      setLiked((prev) => ({ ...prev, [postId]: data.message === "Like añadido" }));
    } catch (err) {
      console.error("Error al dar like:", err);
    }
  };

  // Maneja el envío de nuevos comentarios
  const handleSendComment = async (postId) => {
    if (!currentComment.trim() || !user) return;

    try {
      const res = await fetch(`${API_URL}/api/posts/${postId}/comentarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id, texto: currentComment }),
      });

      const data = await res.json();

      if (Array.isArray(data.comentarios)) {
        setComments((prev) => ({ ...prev, [postId]: data.comentarios }));
      } else if (Array.isArray(data)) {
        setComments((prev) => ({ ...prev, [postId]: data }));
      } else if (data && data._id) {
        setComments((prev) => ({ ...prev, [postId]: [...(prev[postId] || []), data] }));
      } else {
        // Por si el backend no manda info completa
        setComments((prev) => ({
          ...prev,
          [postId]: [
            ...(prev[postId] || []),
            {
              user_id: { username: user.username || "user" },
              texto: currentComment,
              fecha: new Date(),
            },
          ],
        }));
      }

      setCurrentComment("");
    } catch (err) {
      console.error("Error al enviar comentario:", err);
    }
  };

  // Abre o cierra la caja de comentarios
  const toggleCommentBox = (id) => {
    setOpenCommentBox((prev) => (prev === id ? null : id));
  };

  // Cambia a la siguiente imagen del carrusel
  const nextImage = (postId) => {
    setCarouselIndex((prev) => ({
      ...prev,
      [postId]: (prev[postId] + 1) % (posts.find(p => p._id === postId)?.imagenes.length || 1),
    }));
  };

  return (
    <div className="reels-container">
      {posts.map((post) => {
        const images =
          post.imagenes && post.imagenes.length > 0
            ? post.imagenes
            : [post.url_imagen || `https://via.placeholder.com/600`];

        const currentImgIndex = carouselIndex[post._id] || 0;

        return (
          <div key={post._id} className="reel">
            
            {/* Carrusel de imágenes */}
            <div className="reel-carousel">
              <img
                src={images[currentImgIndex]}
                alt={post.titulo}
                className="reel-video"
              />

              {/* Botón para pasar a la siguiente imagen */}
              {images.length > 1 && (
                <>
                  <button
                    className="carousel-btn right"
                    onClick={() => nextImage(post._id)}
                  >
                    ▶️
                  </button>
                </>
              )}
            </div>

            {/* Información del post y acciones */}
            <div className="reel-overlay">
              <div className="reel-info">
                <h3 className="reel-user">@{post.user_id?.username || "usuario"}</h3>
                <p className="reel-caption">
                  {post.contenido || post.titulo || "Sin descripción"}
                </p>
              </div>

              <div
                className="reel-actions"
                ref={(el) => (actionsRefs.current[post._id] = el)}
              >
                {/* Botón de Like */}
                <button
                  className={`icon-btn heart ${
                    post.likes?.includes(user.id) ? "liked" : ""
                  }`}
                  onClick={() => toggleLike(post._id)}
                >
                  {post.likes?.includes(user.id) ? "❤️" : "🤍"}
                </button>
                <span>{post.likes?.length || 0}</span>

                {/* Abrir comentarios */}
                <button
                  className="icon-btn"
                  onClick={() => toggleCommentBox(post._id)}
                >
                  💬
                </button>
                <span>{(comments[post._id] || []).length}</span>

                {/* Copiar link del post */}
                <button
                  className="icon-btn"
                  onClick={() => {
                    const url = `${window.location.origin}/unicreel/${post._id}`;
                    navigator.clipboard
                      .writeText(url)
                      .then(() => alert("Link copiado al portapapeles"))
                      .catch(() => alert("Error al copiar el link"));
                  }}
                >
                  🔗
                </button>
              </div>
            </div>

            {/* Caja de comentarios */}
            {openCommentBox === post._id && (
              <div
                className="comment-box"
                ref={(el) => (commentBoxRefs.current[post._id] = el)}
              >
                <div className="comment-input-container">
                  <input
                    type="text"
                    placeholder="Escribe un comentario..."
                    value={currentComment}
                    onChange={(e) => setCurrentComment(e.target.value)}
                  />
                  <button onClick={() => handleSendComment(post._id)}>
                    Enviar
                  </button>
                </div>

                {/* Lista de comentarios */}
                <div className="comment-list">
                  {(comments[post._id] || []).map((c, i) => (
                    <p key={i} className="comment-item">
                      💬 <b>@{c.user_id?.name || c.user_id?.username || "usuario"}:</b>{" "}
                      {c.texto || c.text || ""}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Footer de navegación */}
      <footer className="perfil-footer">
        <Link to="/home" className="footer-icon">🏠</Link>
        <Link to="/search" className="footer-icon">🔍</Link>
        <Link to="/post" className="footer-icon center">➕</Link>
        <Link to="/reels" className="footer-icon activa">🎞️</Link>
        <Link to="/perfil" className="footer-icon">👤</Link>
      </footer>
    </div>
  );
}
