import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "./cssUnicReel.css";
import "./general.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export default function UnicReel() {
  const { id } = useParams(); 
  const navigate = useNavigate();

  // Estados principales
  const [post, setPost] = useState(null); 
  const [currentImgIndex, setCurrentImgIndex] = useState(0); // Imagen seleccionada del carrusel
  const [liked, setLiked] = useState(false); 
  const [comments, setComments] = useState([]); 
  const [newComment, setNewComment] = useState(""); 

  // Usuario actual desde localStorage
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const currentUserId = storedUser?.id || storedUser?._id;

  // Información del usuario
  const populateComments = async (rawComments) => {
    const enriched = [];

    for (const c of rawComments) {
      if (typeof c.user_id === "string") {
        try {
          const res = await fetch(`${API_URL}/api/users/${c.user_id}`);
          const user = await res.json();
          enriched.push({ ...c, user_id: user });
        } catch {
          enriched.push({ ...c, user_id: { username: "usuario" } });
        }
      } else {
        enriched.push(c);
      }
    }

    return enriched;
  };

  // Cargar Post
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`${API_URL}/api/posts/${id}`);
        const data = await res.json();

        setPost(data);
        setLiked(data.likes?.includes(currentUserId) || false);

        // Cargar comentarios
        const populated = await populateComments(data.comentarios || []);
        setComments(populated);
      } catch (err) {
        console.error("Error al cargar el post:", err);
      }
    };

    fetchPost();
  }, [id]);

  // Función para dar o quitar like
  const handleLike = async () => {
    try {
      const res = await fetch(`${API_URL}/api/posts/${id}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: currentUserId }),
      });

      const data = await res.json();
      setLiked(data.message === "Like añadido"); // Actualizar estado de like

      // Actualizar la lista de likes del post
      setPost((prev) => ({
        ...prev,
        likes:
          data.message === "Like añadido"
            ? [...(prev.likes || []), currentUserId]
            : (prev.likes || []).filter((u) => u !== currentUserId),
      }));
    } catch (err) {
      console.error(err);
    }
  };

  // Función para crear un nuevo comentario
  const handleComment = async () => {
    if (!newComment.trim()) return;

    try {
      const res = await fetch(`${API_URL}/api/posts/${id}/comentarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: currentUserId, texto: newComment }),
      });

      const data = await res.json();

      // Comentarios con info del usuario
      const populated = await populateComments(data.comentarios);
      setComments(populated);
      setNewComment(""); // Limpiar input
    } catch (err) {
      console.error(err);
    }
  };

  // Función para pasar a la siguiente imagen del carrusel
  const nextImage = () => {
    if (!post?.imagenes?.length) return;
    setCurrentImgIndex((prev) => (prev + 1) % post.imagenes.length);
  };

  // Mostrar "Cargando..."
  if (!post) return <p>Cargando...</p>;

  // Mostrar en el carrusel
  const images =
    post.imagenes?.length > 0
      ? post.imagenes
      : [post.url_imagen || "https://via.placeholder.com/600"];

  return (
    <div className="unic-reel-container">
      {/* HEADER */}
      <header className="unic-reel-header">
        <button onClick={() => navigate(-1)} className="btn-volver">
          ← Volver
        </button>
        <h2>{post.titulo || "Post"}</h2>
      </header>

      {/* CARRUSEL */}
      <div className="unic-reel-carousel">
        <img src={images[currentImgIndex]} alt={post.titulo} className="unic-reel-img" />
        {images.length > 1 && (
          <button className="carousel-btn right" onClick={nextImage}>
            ▶
          </button>
        )}
      </div>

      {/* INFORMACIÓN DEL POST */}
      <div className="unic-reel-info">
        <div className="reel-user">
          <strong>@{post.user_id?.name || post.user_id?.username}</strong>
        </div>

        <p className="reel-caption">{post.contenido}</p>

        {/* Hashtags */}
        {post.hashtags?.length > 0 && (
          <div className="reel-hashtags">
            {post.hashtags.map((h, i) => (
              <span key={i} className="hashtag">
                #{h}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ACCIONES */}
      <div className="unic-reel-actions">
        {/* Botón de like */}
        <button onClick={handleLike} className={`heart-btn ${liked ? "liked" : ""}`}>
          {liked ? "❤️" : "🤍"} {post.likes?.length || 0}
        </button>
      </div>

      {/* COMENTARIOS */}
      <div className="unic-reel-comments">
        <h3>Comentarios</h3>

        {/* Lista de comentarios */}
        <div className="comment-list">
          {comments.map((c, i) => (
            <p key={i}>
              <b>@{c.user_id?.name || c.user_id?.username || "usuario"}:</b>{" "}
              {c.texto || c.text}
            </p>
          ))}
        </div>

        {/* Nuevo comentario */}
        <div className="comment-input">
          <input
            type="text"
            placeholder="Escribe un comentario..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button onClick={handleComment}>Enviar</button>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="perfil-footer">
        <Link to="/home" className="footer-icon">
          🏠
        </Link>
        <Link to="/search" className="footer-icon">
          🔍
        </Link>
        <Link to="/post" className="footer-icon center">
          ➕
        </Link>
        <Link to="/reels" className="footer-icon">
          🎞️
        </Link>
        <Link to="/perfil" className="footer-icon">
          👤
        </Link>
      </footer>
    </div>
  );
}
