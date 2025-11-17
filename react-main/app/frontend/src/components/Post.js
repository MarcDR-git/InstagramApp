import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "./cssPost.css";
import "./general.css";

function Post() {
  const [selectedImages, setSelectedImages] = useState([]);
  const [images, setImages] = useState([
    "/registerbackground.jpeg",
    "https://picsum.photos/id/1015/400/400",
    "https://picsum.photos/id/1016/400/400",
    "https://picsum.photos/id/1021/400/400",
  ]);

  //FormData
  const [formData, setFormData] = useState({
    titulo: "",
    contenido: "",
    hashtags: "",
    ubicacion: "",
    etiquetar: "",
    imagenesForm: [],
  });
  const navigate = useNavigate();

  //Constantes
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [userId, setUserId] = useState(null);

  const [userQuery, setUserQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

  useEffect(() => {
    //Usuario logueado
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setUserId(user.id || user._id);
    }
  }, []);

  //Seleccionar imagenes
  const handleSelect = (img) => {
    if (!selectedImages.includes(img)) {
      const newSelected = [...selectedImages, img];
      setSelectedImages(newSelected);
      setFormData((prev) => ({ ...prev, imagenesForm: newSelected }));
    }
  };

  //Cargar Imagenes
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files
      .map((file) => URL.createObjectURL(file))
      .slice(0, 9 - images.length);

    if (newImages.length === 0) return;

    setImages((prev) => [...prev, ...newImages]);
    const newSelected = [...selectedImages, ...newImages];
    setSelectedImages(newSelected);
    setFormData((prev) => ({ ...prev, imagenesForm: newSelected }));
  };

  //Vaciar las imagenes
  const handleClearImages = () => {
    setSelectedImages([]);
    setFormData((prev) => ({ ...prev, imagenesForm: [] }));
  };

  //Recargar al cambiar
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  //Submit
  const handleSubmit = async () => {
    setError("");
    setSuccess("");

    //Validación
    if (!formData.titulo || !formData.contenido) {
      setError("Título y contenido son obligatorios");
      return;
    }

    if (!userId) {
      setError("No se ha detectado un usuario logueado. Inicia sesión nuevamente.");
      return;
    }

    try {
      //Cargar Posts
      const response = await fetch(`${API_URL}/api/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titulo: formData.titulo,
          contenido: formData.contenido,
          user_id: userId,
          imagenes: formData.imagenesForm.length > 0 ? formData.imagenesForm : null,
          hashtags: typeof formData.hashtags === "string" 
            ? formData.hashtags.split(",").map((tag) => tag.trim()).filter(Boolean)
            : [],
          ubicacion: formData.ubicacion ? formData.ubicacion.trim() : null,
          etiquetas: typeof formData.etiquetar === "string" 
            ? formData.etiquetar.split(",").map((u) => u.trim()).filter(Boolean)
            : [],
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
          etiquetar: "",
          imagenesForm: [],
        });
        setSelectedImages([]);
        navigate("/home")
      }
    } catch (err) {
      setError("Error real: " + err.message);
    }
  };

  //Busqueda de usuarios
  const handleUserSearch = async () => {
    if (!userQuery.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/users/search?query=${userQuery}`);
      const data = await res.json();
      setSearchResults(data);
      setShowResults(true);
    } catch (err) {
      console.error("Error buscando usuarios:", err);
    }
  };

  return (
    <div className="post-container neon-card">
      <h2 className="post-title">Nueva Publicación</h2>

      {/* Sección para subir imágenes */}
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
        {selectedImages.length > 0 && (
          <button className="btn-neon" onClick={handleClearImages} style={{ marginLeft: "10px" }}>
            Vaciar imágenes
          </button>
        )}
      </div>

      {/* Galería de imágenes */}
      {images.length > 0 && (
        <div className="grid-gallery">
          {images.map((img, index) => (
            <div
              key={index}
              className={`photo-box neon-border ${
                selectedImages.includes(img) ? "selected" : ""
              }`}
              onClick={() => handleSelect(img)}
            >
              <img src={img} alt={`post-${index}`} />
              <div className="overlay">
                <span className="plus-symbol">+</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lista de imágenes seleccionadas */}
      {formData.imagenesForm.length > 0 && (
        <div className="selected-images-list">
          <h4>Imágenes seleccionadas ({formData.imagenesForm.length}):</h4>
          <ul>
            {formData.imagenesForm.map((img, idx) => (
              <li key={idx}>{img}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Formulario de post */}
      <div className="post-form">
        <label>Título</label>
        <input name="titulo" value={formData.titulo} onChange={handleChange} />

        <label>Contenido</label>
        <textarea name="contenido" value={formData.contenido} onChange={handleChange} />

        <label>Hashtags (separa con comas)</label>
        <input name="hashtags" value={formData.hashtags} onChange={handleChange} />

        <label>Ubicación</label>
        <input name="ubicacion" value={formData.ubicacion} onChange={handleChange} />

        <label>Etiquetar usuarios</label>
        <input name="etiquetar" value={formData.etiquetar} onChange={handleChange} />

        {/* Buscador de usuarios para etiquetar */}
        <div className="user-search" style={{ marginTop: "10px" }}>
          <label>Buscador de usuario</label>
          <input
            type="text"
            value={userQuery}
            onChange={(e) => setUserQuery(e.target.value)}
            placeholder="Escribe nombre de usuario..."
          />
          <button
            type="button"
            className="btn-neon"
            onClick={handleUserSearch}
            style={{ marginLeft: "10px" }}
          >
            Buscar
          </button>

          {/* Mostrar resultados de búsqueda */}
          {showResults && searchResults.length > 0 && (
            <ul className="search-results">
              {searchResults.map((user) => (
                <li
                  key={user._id}
                  onClick={() => {
                    const currentTags = formData.etiquetar
                      .split(",")
                      .map((u) => u.trim())
                      .filter(Boolean);
                    if (!currentTags.includes(user._id)) {
                      const newTags = [...currentTags, user._id].join(", ");
                      setFormData(prev => ({ ...prev, etiquetar: newTags }));
                    }
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <strong>{user.username}</strong> — {user._id}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Botón de enviar post */}
        <button className="btn-neon" type="button" onClick={handleSubmit} style={{ marginTop: "15px" }}>
          Crear Post
        </button>

        {/* Mensajes de error o éxito */}
        {error && <div style={{ color: "red", marginTop: "10px" }}>{error}</div>}
        {success && <div style={{ color: "green", marginTop: "10px" }}>{success}</div>}
      </div>
    </div>
  );
}

export default Post;