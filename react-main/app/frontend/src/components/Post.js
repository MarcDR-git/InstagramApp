import React, { useState } from "react";
import "./cssPost.css";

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
      .slice(0, 9 - images.length); // Limitar para no superar 9 imágenes
    if (newImages.length === 0) return;
    setImages((prev) => [...prev, ...newImages]);
  };

  return (
    <div className="post-container">
      <h2>Nueva Publicación</h2>

      {/* Input para subir nuevas fotos */}
      <div style={{ marginBottom: "20px" }}>
        <label
          htmlFor="upload-photo"
          style={{
            backgroundColor: "#0095f6",
            color: "white",
            padding: "10px 16px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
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
            <div key={index} className="photo-box" onClick={() => handleSelect(img)}>
              <img src={img} alt={`post-${index}`} />
              <div className="overlay">
                <span className="plus-symbol">+</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="selected-preview">
          <img src={selectedImage} alt="selected" />
          <button onClick={() => setSelectedImage(null)}>Elegir otra foto</button>
        </div>
      )}
    </div>
  );
}

export default Post;
