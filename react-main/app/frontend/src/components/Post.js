import React, { useState } from "react";
import "./cssPost.css";
import './general.css';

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

  const handleSelect = (img) => {
    setSelectedImage(img);
    alert(`Has seleccionado esta foto:\n${img}`);
  };

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files
      .map((file) => URL.createObjectURL(file))
      .slice(0, 9 - images.length);
    if (newImages.length === 0) return;
    setImages((prev) => [...prev, ...newImages]);
  };

  return (
    <div className="post-container neon-card">
      <h2 className="post-title">Nueva Publicación</h2>

      {/* Botón para subir nuevas fotos */}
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

      {/* Vista de selección o galería */}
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
    </div>
  );
}

export default Post;
