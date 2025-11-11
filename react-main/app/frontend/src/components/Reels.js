import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./cssReels.css";
import './general.css';

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function Reels() {
  const [posts, setPosts] = useState([]);
  const [liked, setLiked] = useState({});
  const [comments, setComments] = useState({}); // { postId: [ { user_id, texto, fecha, ... } ] }
  const [currentComment, setCurrentComment] = useState(""); // texto del input (compartido)
  const [openCommentBox, setOpenCommentBox] = useState(null);
  const [user, setUser] = useState(null);
  const actionsRefs = useRef({});
  const commentBoxRefs = useRef({});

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

        // Rellenar comments desde post.comentarios (si existe)
        const initialComments = {};
        (data || []).forEach((p) => {
          // Normaliza: puede llamarse comentarios o comments según tu backend
          initialComments[p._id] = p.comentarios || p.comments || [];
        });
        setComments(initialComments);
      } catch (error) {
        console.error("Error al cargar publicaciones:", error);
      }
    };

    fetchPosts();
  }, []);

  // Toggle like: usa endpoint /api/posts/:id/like
  const toggleLike = async (postId) => {
    if (!user) return;
    try {
      const res = await fetch(`${API_URL}/api/posts/${postId}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id }),
      });
      const data = await res.json();
      // data.message esperable: "Like añadido" / "Like eliminado"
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
      setLiked((prev) => ({ ...prev, [postId]: data.message === "Like añadido" }));
    } catch (err) {
      console.error("Error al dar like:", err);
    }
  };

  // Enviar comentario al backend. Ruta usada: /api/posts/:postId/comentarios
  const handleSendComment = async (postId) => {
    if (!currentComment.trim() || !user) return;

    try {
      const res = await fetch(`${API_URL}/api/posts/${postId}/comentarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // NOTE: campo "texto" (según backend que escribimos antes)
        body: JSON.stringify({ user_id: user.id, texto: currentComment }),
      });

      // parse response
      const data = await res.json();

      // Manejar distintas respuestas posibles del backend:
      // - Si responde { comentarios: [...] } -> actualizamos con ese array
      // - Si responde el comentario creado -> lo añadimos al array existente
      // - Si responde { message: ..., comentarios: [...] } -> usar comentarios
      if (data && Array.isArray(data.comentarios)) {
        setComments((prev) => ({ ...prev, [postId]: data.comentarios }));
      } else if (Array.isArray(data)) {
        // por si devuelve directamente el array
        setComments((prev) => ({ ...prev, [postId]: data }));
      } else if (data && data._id) {
        // si devuelve el comentario creado
        setComments((prev) => ({ ...prev, [postId]: [...(prev[postId] || []), data] }));
      } else if (data && data.message) {
        // si devuelve sólo mensaje (fall-back), recargamos posts para sincronizar
        // (puedes optimizar a hacer un fetch del post concreto)
        const ref = await fetch(`${API_URL}/api/posts`);
        const postsData = await ref.json();
        setPosts(postsData);
        const initialComments = {};
        (postsData || []).forEach((p) => {
          initialComments[p._id] = p.comentarios || p.comments || [];
        });
        setComments(initialComments);
      } else {
        // fall-back: añadir localmente (optimista)
        setComments((prev) => ({
          ...prev,
          [postId]: [
            ...(prev[postId] || []),
            { user_id: { username: user.username || "user" }, texto: currentComment, fecha: new Date() },
          ],
        }));
      }

      setCurrentComment("");
    } catch (err) {
      console.error("Error al enviar comentario:", err);
    }
  };

  const toggleCommentBox = (id) => {
    setOpenCommentBox((prev) => (prev === id ? null : id));
  };

  return (
    <div className="reels-container">
      {posts.map((post, index) => (
        <div key={post._id} className="reel">
          {/* Imagen principal desde DB */}
          <img
            src={post.url_imagen ? `${API_URL}${post.url_imagen}` : "https://via.placeholder.com/600"}
            alt={post.titulo}
            className="reel-video"
          />

          {/* Imagen aleatoria debajo */}
          <img
            src={`https://picsum.photos/600/600?random=${index + 1}`}
            alt={`Generada ${index + 1}`}
            className="reel-video"
          />

          <div className="reel-overlay">
            <div className="reel-info">
              <h3 className="reel-user">@{post.user_id?.username || "usuario"}</h3>
              <p className="reel-caption">{post.contenido || post.titulo || "Sin descripción"}</p>
            </div>

            <div className="reel-actions" ref={(el) => (actionsRefs.current[post._id] = el)}>
              <button
                className={`icon-btn heart ${post.likes?.includes(user.id) ? "liked" : ""}`}
                onClick={() => toggleLike(post._id)}
              >
                {post.likes?.includes(user.id) ? "❤️" : "🤍"}
              </button>
              <span>{post.likes?.length || 0}</span>

              <button className="icon-btn" onClick={() => toggleCommentBox(post._id)}>💬</button>
              <span>{(comments[post._id] || []).length}</span>

              <button className="icon-btn">🔗</button>
            </div>
          </div>

          {/* Caja de comentarios (sólo para el post abierto) */}
          {openCommentBox === post._id && (
            <div className="comment-box" ref={(el) => (commentBoxRefs.current[post._id] = el)}>
              <div className="comment-input-container">
                <input
                  type="text"
                  placeholder="Escribe un comentario..."
                  value={currentComment}
                  onChange={(e) => setCurrentComment(e.target.value)}
                />
                <button onClick={() => handleSendComment(post._id)}>Enviar</button>
              </div>

              <div className="comment-list">
                {(comments[post._id] || []).map((c, i) => (
                  <p key={i} className="comment-item">
                    💬 <b>@{c.user_id?.username || (c.user_id && c.user_id.username) || "usuario"}:</b>{" "}
                    {c.texto || c.text || ""}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
       {/* FOOTER IGUAL QUE HOME */}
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
