import React, { useState } from "react";
import "./cssPost.css";
import "./general.css";

function Post({ userId }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [images, setImages] = useState([
    "/rback.jpg",
    "/registerbackground.jpeg",
    "https://picsum.photos/id/1015/400/400",
    "https://picsum.photos/id/1016/400/400",

  ]);

  const [formData, setFormData] = useState({
    titulo: "",
    contenido: "",
    hashtags: "",
    ubicacion: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

  // Seleccionar imagen
  const handleSelect = (img) => {
    setSelectedImage(img);
    alert(`Has seleccionado esta foto:\n${img}`);
  };

  // Subir nuevas imágenes
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files
      .map((file) => URL.createObjectURL(file))
      .slice(0, 9 - images.length);
    if (newImages.length === 0) return;
    setImages((prev) => [...prev, ...newImages]);
  };

  // Cambios en inputs del formulario
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Enviar post al backend
  const handleSubmit = async () => {
    setError("");
    setSuccess("");

    if (!formData.titulo || !formData.contenido) {
      setError("Título y contenido son obligatorios");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo: formData.titulo,
          contenido: formData.contenido,
          user_id: userId,
          url_imagen: selectedImage || null,
          hashtags: formData.hashtags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),
          ubicacion: formData.ubicacion || null
        })
      });

      const data = await response.json();

      if (!response.ok) setError(data.message || "Error al crear el post");
      else {
        setSuccess("Post creado ✅");
        setFormData({
          titulo: "",
          contenido: "",
          hashtags: "",
          ubicacion: ""
        });
        setSelectedImage(null);
      }
    } catch (err) {
      setError("Error real: " + err.message);
    }
  };

  return (
    <div className="post-container neon-card">
      <h2 className="post-title">Nueva Publicación</h2>

      {/* Sección de subir fotos */}
      <div className="upload-section">
        <label htmlFor="upload-photo" className="btn-neon">
          Subir foto
        </label>
        <input
          id="upload-photo"
          type="file"
          accept="image/*"
          multiple
          style={{ display: "none" }}
          onChange={handleUpload}
        />
      </div>

      {/* Galería */}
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
          <button className="btn-neon" onClick={() => setSelectedImage(null)}>
            Elegir otra foto
          </button>
        </div>
      )}

      {/* Formulario */}
      <div className="post-form">
        <label>Título</label>
        <input
          name="titulo"
          value={formData.titulo}
          onChange={handleChange}
        />

        <label>Contenido</label>
        <textarea
          name="contenido"
          value={formData.contenido}
          onChange={handleChange}
        />

        <label>Hashtags (separados por coma)</label>
        <input
          name="hashtags"
          value={formData.hashtags}
          onChange={handleChange}
        />

        <label>Ubicación</label>
        <input
          name="ubicacion"
          value={formData.ubicacion}
          onChange={handleChange}
        />

        <button className="btn-neon" type="button" onClick={handleSubmit}>
          Crear Post
        </button>

        {error && <div style={{ color: "red" }}>{error}</div>}
        {success && <div style={{ color: "green" }}>{success}</div>}
      </div>
    </div>
  );
}

export default Post;
