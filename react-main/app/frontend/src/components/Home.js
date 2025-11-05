import React, { useState, useRef, setPage } from "react";
import "./cssHome.css";
import './general.css';

const postsData = [
  {
    id: 1,
    user: "@usuario1",
    avatar: "@1",
    img: "https://picsum.photos/600/600?random=1",
    description: "Descripción breve de la primera foto, estilo neón."
  },
  {
    id: 2,
    user: "@usuario2",
    avatar: "@2",
    img: "https://picsum.photos/600/600?random=2",
    description: "Segunda publicación con un estilo limpio y moderno."
  },
  {
    id: 3,
    user: "@usuario3",
    avatar: "@3",
    img: "https://picsum.photos/600/600?random=3",
    description: "Tercer post de ejemplo con un toque de neón."
  },
  {
    id: 4,
    user: "@usuario4",
    avatar: "@4",
    img: "https://picsum.photos/600/600?random=4",
    description: "Cuarta publicación, colores vibrantes."
  },
  {
    id: 5,
    user: "@usuario5",
    avatar: "@5",
    img: "https://picsum.photos/600/600?random=5",
    description: "Quinto post con estilo moderno y limpio."
  }
];

const Home = () => {
  const [likes, setLikes] = useState({});
  const heartsRef = useRef({});

  const toggleLike = (id) => {
    setLikes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const link = "https://es.wikipedia.org/wiki/Wikipedia:Portada"
  const sharePost = () => {
    navigator.clipboard.writeText(link).then(() => alert("Link copiado"))
  };

  const handleDoubleClick = (id) => {
    const heart = heartsRef.current[id];
    if (!heart) return;
    heart.classList.add("show");
    toggleLike(id);
    setTimeout(() => heart.classList.remove("show"), 800);
  };

  return (
    <div className="app-container">
      {/* HEADER */}
      <div className="header-placeholder">
        <h1>Instagram</h1>
      </div>

      {/* FEED */}
      <div className="feed-container">
        {/* Gran espacio inicial para que el header no lo tape */}
        <div style={{ height: "2400px" }}></div>

        {postsData.map((post) => (
          <div className="post-card" key={post.id}>
            <div className="post-header">
              <div className="user-avatar">{post.avatar}</div>
              <div className="user-name">{post.user}</div>
            </div>
            <div className="img-wrapper">
              <img
                className="post-img"
                src={post.img}
                alt={`Post ${post.id}`}
                onDoubleClick={() => handleDoubleClick(post.id)}
              />
              <div
                className="heart-overlay"
                ref={(el) => (heartsRef.current[post.id] = el)}
              >
                ❤
              </div>
            </div>
            <div className="post-description">{post.description}</div>
            <div className="post-footer">
              <button
                className={`like-button ${likes[post.id] ? "liked" : ""}`}
                onClick={() => toggleLike(post.id)}
              >
                ❤
              </button>
              <button onClick={sharePost}>⤴</button>
            </div>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <footer className="perfil-footer">
  <div className="footer-icon" onClick={() => setPage("home")}>🏠</div>
  <div className="footer-icon" onClick={() => setPage("search")}>🔍</div> {/* ✅ corregido */}
  <div className="footer-icon center" onClick={() => setPage("post")}>➕</div>
  <div className="footer-icon" onClick={() => setPage("reels")}>🎞️</div>
  <div className="footer-icon" onClick={() => setPage("perfil")}>👤</div>
</footer>
    </div>
  );
};

export default Home;
