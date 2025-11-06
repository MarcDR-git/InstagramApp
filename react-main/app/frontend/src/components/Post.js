import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./cssPost.css";
import "./general.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Post() {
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
    alert(`Has seleccionado esta foto:\n${img}`);
  };

  // Subir nuevas imágenes (local preview)
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => URL.createObjectURL(file));
    if (newImages.length === 0) return;
    setImages((prev) => [...prev, ...newImages].slice(0, 9));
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
          id="upload-photo"
          type="file"
          accept="image/*"
          multiple
          style={{ display: "none" }}
          onChange={handleUpload}
        />
      </div>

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
