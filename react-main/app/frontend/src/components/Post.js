import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./cssPost.css";
import "./general.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Post() {
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [images, setImages] = useState([
    "/rback.jpg",
    "/registerbackground.jpeg",
    "https://picsum.photos/id/1015/400/400",
    "https://picsum.photos/id/1016/400/400",
    "https://picsum.photos/id/1021/400/400",
    "https://picsum.photos/id/1025/400/400",
    "https://picsum.photos/id/1035/400/400",
    "https://picsum.photos/id/1040/400/400",
    "https://picsum.photos/id/1045/400/400",
  ]);

  const navigate = useNavigate();

  // Selección de imagen
  const handleSelect = (img) => {
    setSelectedImage(img);
  };

  // Subir nuevas imágenes (local preview)
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => URL.createObjectURL(file));
    if (newImages.length === 0) return;
    setImages((prev) => [...prev, ...newImages].slice(0, 9));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(null);

    if (!titulo || !contenido) {
      setMensaje("⚠️ Debes llenar título y contenido.");
      return;
    }

    try {
      const user_id = "672b4c1f6f7b9f8a8870b123"; // ← reemplazar luego dinámicamente

      const body = {
        titulo,
        contenido,
        user_id,
        url_imagen: selectedImage || null,
        ubicacion: ubicacion.trim() || null,
        hashtags: hashtags
          .split(/[ ,]+/)
          .map((tag) => tag.startsWith("#") ? tag : `#${tag}`)
          .filter((tag) => tag.length > 1),
      };

      const resp = await fetch("https://localhost:5000/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!resp.ok) throw new Error(`Error HTTP ${resp.status}`);
      const data = await resp.json();
      setMensaje("✅ Post publicado correctamente.");
      setUltimoPost(data);

      // Reiniciar formulario
      setTitulo("");
      setContenido("");
      setUbicacion("");
      setHashtags("");
      setSelectedImage(null);
    } catch (err) {
      console.error(err);
      setMensaje("❌ Error al publicar el post.");
    }
  };

  return (
    <div className="post-container neon-card">
      {/* HEADER */}
      <header className="post-header">
        <div className="back-icon" onClick={() => navigate("/")}>←</div>
        <h2 className="post-title">Nueva Publicación</h2>
        <div className="settings-icon">⚙️</div>
      </header>

      {/* Subir foto */}
      <div className="upload-section">
        <label htmlFor="upload-photo" className="btn-neon">
          Subir foto
        </label>
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          className="input-neon"
        />
        <textarea
          placeholder="Escribe algo..."
          value={contenido}
          onChange={(e) => setContenido(e.target.value)}
          className="textarea-neon"
        />

      {/* Galería o vista previa */}
      {!selectedImage ? (
        <div className="grid-gallery">
          {images.map((img, index) => (
            <div
              key={index}
              className="photo-box neon-border"
              onClick={() => handleSelect(img)}
            >
              <img src={img} alt={`post-${index}`} />
              <div className="overlay">
                <span className="plus-symbol">+</span>
              </div>
            </div>
          ))}
        </div>

        {!selectedImage ? (
          <div className="grid-gallery">
            {images.map((img, index) => (
              <div
                key={index}
                className="photo-box neon-border"
                onClick={() => handleSelect(img)}
              >
                <img src={img} alt={`post-${index}`} />
                <div className="overlay">
                  <span className="plus-symbol">+</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="selected-preview">
            <div className="selected-image neon-border">
              <img src={selectedImage} alt="selected" />
            </div>
            <button
              type="button"
              className="btn-neon"
              onClick={() => setSelectedImage(null)}
            >
              Elegir otra foto
            </button>
          </div>
        )}

        <button type="submit" className="btn-neon" style={{ marginTop: "1rem" }}>
          Publicar
        </button>

        {mensaje && <p className="status-msg">{mensaje}</p>}
      </form>

      {ultimoPost && (
        <div className="preview neon-border" style={{ marginTop: "2rem", padding: "1rem" }}>
          <h3>{ultimoPost.titulo}</h3>
          <p>{ultimoPost.contenido}</p>
          {ultimoPost.url_imagen && (
            <img
              src={ultimoPost.url_imagen}
              alt="imagen"
              style={{ width: "100%", borderRadius: "10px", marginTop: "10px" }}
            />
          )}
          {ultimoPost.ubicacion && (
            <p>
              📍{" "}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  ultimoPost.ubicacion
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="location-link"
              >
                {ultimoPost.ubicacion}
              </a>
            </p>
          )}
          {ultimoPost.hashtags && ultimoPost.hashtags.length > 0 && (
            <p style={{ marginTop: "8px", color: "#00ffff" }}>
              {ultimoPost.hashtags.join(" ")}
            </p>
          )}
        </div>
      )}

      {/* FOOTER */}
      <footer className="perfil-footer">
        <div className="footer-icon" onClick={() => navigate("/")}>🏠</div>
        <div className="footer-icon" onClick={() => navigate("/search")}>🔍</div>
        <div className="footer-icon center activa" onClick={() => navigate("/post")}>➕</div>
        <div className="footer-icon" onClick={() => navigate("/reels")}>🎞️</div>
        <div className="footer-icon" onClick={() => navigate("/perfil")}>👤</div>
      </footer>
    </div>
  );
}

export default Post;

