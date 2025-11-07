import React, { useState } from "react";
import "./cssPost.css";
import "./general.css";

function Post() {
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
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

  const [mensaje, setMensaje] = useState(null);

  const handleSelect = (img) => {
    setSelectedImage(img);
  };

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => URL.createObjectURL(file));
    if (newImages.length === 0) return;
    setImages((prev) => [...prev, ...newImages]);
  };

  // ✅ Enviar post al backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(null);

    if (!titulo || !contenido) {
      setMensaje("⚠️ Debes llenar título y contenido.");
      return;
    }

    try {
      // Aquí deberías usar el ID real del usuario logueado:
      const user_id = "672b4c1f6f7b9f8a8870b123"; // <-- reemplazar luego dinámicamente

      const body = {
        titulo,
        contenido,
        user_id,
        url_imagen: selectedImage || null,
      };

      const resp = await fetch("https://localhost:5000/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!resp.ok) throw new Error(`Error HTTP ${resp.status}`);
      const data = await resp.json();
      setMensaje("✅ Post publicado correctamente.");
      console.log("Nuevo post:", data);

      // Reiniciar formulario
      setTitulo("");
      setContenido("");
      setSelectedImage(null);
    } catch (err) {
      console.error(err);
      setMensaje("❌ Error al publicar el post.");
    }
  };

  return (
    <div className="post-container neon-card">
      <h2 className="post-title">Nueva Publicación</h2>

      <form onSubmit={handleSubmit} className="post-form">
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

        {/* Subir o elegir imagen */}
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
    </div>
  );
}

export default Post;
