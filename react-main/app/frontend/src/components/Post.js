import React, { useState, useEffect } from "react";
import "./cssPost.css";
import "./general.css";

function Post() {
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
    ubicacion: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [userId, setUserId] = useState(null);

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

  // ✅ Obtener el id del usuario logueado desde localStorage al montar el componente
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUserId(user.id || user._id); // por si el backend devuelve "_id" en lugar de "id"
    }
  }, []);

  // Seleccionar imagen de la galería
  const handleSelect = (img) => {
    setSelectedImage(img);
    alert(`Has seleccionado esta foto:\n${img}`);
  };

  // Subir nuevas imágenes desde el dispositivo
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files
      .map((file) => URL.createObjectURL(file))
      .slice(0, 9 - images.length);
    if (newImages.length === 0) return;
    setImages((prev) => [...prev, ...newImages]);
  };

  // Controlar los cambios del formulario
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Enviar el post al backend
  const handleSubmit = async () => {
    setError("");
    setSuccess("");

    if (!formData.titulo || !formData.contenido) {
      setError("Título y contenido son obligatorios");
      return;
    }

    if (!userId) {
      setError("No se ha detectado un usuario logueado. Inicia sesión nuevamente.");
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
          ubicacion: formData.ubicacion || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Error al crear el post");
      } else {
        setSuccess("✅ Post creado correctamente");
        setFormData({
          titulo: "",
          contenido: "",
          hashtags: "",
          ubicacion: "",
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

      {/* Subir fotos */}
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

        {error && <div style={{ color: "red", marginTop: "10px" }}>{error}</div>}
        {success && (
          <div style={{ color: "green", marginTop: "10px" }}>{success}</div>
        )}
      </div>
    </div>
  );
}

export default Post;
