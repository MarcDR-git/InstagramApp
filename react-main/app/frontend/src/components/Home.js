import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./cssHome.css";
import "./general.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [likes, setLikes] = useState({});
  const [carouselIndex, setCarouselIndex] = useState({});
  const heartsRef = useRef({});
  const navigate = useNavigate();

  // 🔹 Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // 🔹 Cargar usuario y posts
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      alert("Debes iniciar sesión primero");
      navigate("/");
      return;
    }
    setUser(storedUser);

    const fetchPosts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/posts`);
        const data = await res.json();
        setPosts(data);

        // Inicializa índice del carrusel
        const initialIndex = {};
        data.forEach((p) => (initialIndex[p._id] = 0));
        setCarouselIndex(initialIndex);
      } catch (error) {
        console.error("Error al cargar publicaciones:", error);
      }
    };

    fetchPosts();
  }, [navigate]);

  // ❤️ Toggle Like
  const toggleLike = async (postId) => {
    if (!user) return;

    try {
      const res = await fetch(`${API_URL}/api/posts/${postId}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id }),
      });

      const data = await res.json();

      setPosts((prevPosts) =>
        prevPosts.map((p) =>
          p._id === postId
            ? {
                ...p,
                likes:
                  data.message === "Like añadido"
                    ? [...p.likes, user.id]
                    : p.likes.filter((id) => id !== user.id),
              }
            : p
        )
      );

      setLikes((prev) => ({
        ...prev,
        [postId]: data.message === "Like añadido",
      }));
    } catch (err) {
      console.error("Error al hacer like:", err);
    }
  };

  // 💫 Doble click efecto corazón
  const handleDoubleClick = (postId) => {
    const heart = heartsRef.current[postId];
    if (!heart) return;
    heart.classList.add("show");
    toggleLike(postId);
    setTimeout(() => heart.classList.remove("show"), 800);
  };

  // 🚀 Carrusel de imágenes
  const prevImage = (postId) => {
    setCarouselIndex((prev) => {
      const total = posts.find((p) => p._id === postId)?.imagenes?.length || 1;
      return { ...prev, [postId]: prev[postId] > 0 ? prev[postId] - 1 : total - 1 };
    });
  };

  const nextImage = (postId) => {
    setCarouselIndex((prev) => {
      const total = posts.find((p) => p._id === postId)?.imagenes?.length || 1;
      return { ...prev, [postId]: (prev[postId] + 1) % total };
    });
  };

  // 🔗 Compartir post
  const sharePost = (postId) => {
    const url = `${window.location.origin}/unicreel/${postId}`;
    navigator.clipboard.writeText(url)
      .then(() => alert("Link copiado al portapapeles"))
      .catch(() => alert("Error al copiar el link"));
  };

  // 🔹 Redirigir a UnicReel
  const goToUnicReel = (postId) => {
    navigate(`/unicreel/${postId}`);
  };

  if (!user) return <p>Cargando usuario...</p>;

  return (
    <div className="app-container">
      {/* HEADER */}
      <div className="header-placeholder">
        <h1>Instagram</h1>
        <button
          className="btn-neon logout-btn"
          onClick={handleLogout}
          style={{
            flex: "left",
            fontSize: "0.8rem",
            padding: "2px 4px",
            marginLeft: "20px",
            minWidth: "auto",
            width: "auto",
            height: "24px",
          }}
        >
          Logout
        </button>
      </div>

      {/* FEED */}
      <div className="feed-container">
        {posts.length > 0 ? (
          posts.map((post) => {
            const images =
              post.imagenes && post.imagenes.length > 0
                ? post.imagenes
                : [post.url_imagen || "https://via.placeholder.com/600"];
            const currentImgIndex = carouselIndex[post._id] || 0;

            return (
              <div className="post-card" key={post._id}>
                {/* HEADER POST */}
                <div className="post-header">
                  <div className="user-avatar">
                    {post.user_id?.profileImage ? (
                      <img
                        src={post.user_id.profileImage}
                        alt={post.user_id.username}
                        className="avatar-img"
                      />
                    ) : (
                      <div className="avatar-fallback">
                        {post.user_id?.username?.charAt(0).toUpperCase() || "?"}
                      </div>
                    )}
                  </div>
                  <div className="user-name-location">
                    <div className="user-name">
                      {post.user_id?.name || post.user_id?.username || "usuario"}
                    </div>
                    {post.ubicacion && (
                      <div className="post-location">
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            post.ubicacion
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontSize: "0.8rem",
                            color: "#00f",
                            textDecoration: "underline",
                          }}
                        >
                          📍 {post.ubicacion}
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* IMAGEN / CARRUSEL */}
                <div className="img-wrapper">
                  <div className="carousel-wrapper" onClick={() => goToUnicReel(post._id)}>
                    <img
                      className="post-img"
                      src={images[currentImgIndex]}
                      alt={post.titulo}
                      onDoubleClick={() => handleDoubleClick(post._id)}
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                  {images.length > 1 && (
                    <>
                      <button className="carousel-btn right" onClick={() => nextImage(post._id)}>
                        ▶️
                      </button>
                    </>
                  )}
                  <div
                    className="heart-overlay"
                    ref={(el) => (heartsRef.current[post._id] = el)}
                  >
                    ❤
                  </div>
                </div>

                {/* CONTENIDO */}
                <div className="post-description">{post.contenido}</div>
                {post.hashtags && post.hashtags.length > 0 && (
                  <div className="post-hashtags">
                    {post.hashtags.map((tag, i) => (
                      <span key={i} className="hashtag">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* FOOTER POST */}
                <div className="post-footer">
                  <button
                    className={`like-button ${post.likes?.includes(user.id) ? "liked" : ""}`}
                    onClick={() => toggleLike(post._id)}
                  >
                    ❤ {post.likes?.length || 0}
                  </button>
                  <button onClick={() => sharePost(post._id)}>⤴</button>
                </div>
              </div>
            );
          })
        ) : (
          <p style={{ textAlign: "center", marginTop: "2rem" }}>No hay publicaciones aún.</p>
        )}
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
};

export default Home;
