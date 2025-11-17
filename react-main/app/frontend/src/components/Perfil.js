import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./cssPerfil.css";
import "./general.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";
const avatarOptions = [
  "/avatars/avatar1.png",
  "/avatars/avatar2.png",
  "/avatars/avatar3.png",
  "/avatars/avatar4.png",
  "/avatars/avatar5.png",
];

const Perfil = () => {
  // Estados principales
  const [posts, setPosts] = useState([]); 
  const [user, setUser] = useState(null); 
  const [followersCount, setFollowersCount] = useState(0); 
  const [followingCount, setFollowingCount] = useState(0); 
  const [activeTab, setActiveTab] = useState("publicaciones"); // Tab activo (publicaciones o etiquetas)
  const [showEditModal, setShowEditModal] = useState(false); 
  const [editData, setEditData] = useState({
    name: "",
    description: "",
    profileImage: "",
  }); 

  const navigate = useNavigate();

  //Cargar datos del usuario desde localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      alert("Debes iniciar sesión primero");
      window.location.href = "/";
      return;
    }
    setUser(storedUser);
    fetchUserData(storedUser.id);
    fetchPosts(storedUser.id, "publicaciones");
  }, []);

  // Obtener datos del usuario
  const fetchUserData = async (userId) => {
    try {
      const res = await fetch(`${API_URL}/api/users/${userId}`);
      const data = await res.json();
      if (data && data.followers) {
        setFollowersCount(data.followers.length);
        setFollowingCount(data.followingCount || 0);
        setEditData({
          name: data.name || "",
          description: data.description || "",
          profileImage: data.profileImage || avatarOptions[0],
        });
      }
    } catch (error) {
      console.error("Error al cargar datos del usuario:", error);
    }
  };

  // Obtener publicaciones según la pestaña activa
  const fetchPosts = async (userId, tab) => {
    try {
      let url = "";
      if (tab === "publicaciones") {
        url = `${API_URL}/api/posts/user/${userId}`;
      } else if (tab === "etiquetas") {
        url = `${API_URL}/api/posts/tagged/${userId}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error("Error al cargar posts:", error);
    }
  };

  // Cambiar la pestaña activa y cargar los posts correspondientes
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (user) fetchPosts(user.id, tab);
  };

  // Mostrar edición
  const handleEditClick = () => {
    setShowEditModal(true);
  };

  // Guardar cambios del perfil
  const handleSave = async () => {
    try {
      const res = await fetch(`${API_URL}/api/users/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Perfil actualizado correctamente");
        setUser((prev) => ({ ...prev, ...editData }));
        localStorage.setItem("user", JSON.stringify({ ...user, ...editData }));
        setShowEditModal(false);
      } else {
        alert(data.message || "Error al actualizar perfil");
      }
    } catch (error) {
      console.error("Error al guardar cambios:", error);
    }
  };

  // Navegar a un post específico
  const handlePostClick = (postId) => {
    navigate(`/unicreel/${postId}`);
  };

  if (!user) return <p>Cargando usuario...</p>;

  return (
    <div className="perfil-container">
      {/* HEADER */}
      <header className="perfil-header">
        <div className="app-navbar">
          <div className="home-button"><span>HOME</span></div>
          <div className="settings-icon" onClick={handleEditClick}>⚙️</div>
        </div>

        <div className="header-top">
          {/* Foto de perfil */}
          <div className="foto-perfil-wrapper">
            <div
              className="foto-perfil"
              style={{
                backgroundImage: `url(${editData.profileImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
          </div>

          {/* Información del usuario */}
          <div className="datos-usuario">
            <h2 className="nombre-usuario">@{user.username}</h2>
            <span className="nombre-texto">{editData.name || user.email}</span>

            {/* Contadores de publicaciones, seguidores y seguidos */}
            <div className="contadores-grid">
              <div className="contador-item">
                <span className="numero">{posts.length}</span>
                <span className="etiqueta">Publicaciones</span>
              </div>
              <div className="contador-item">
                <span className="numero">{followersCount}</span>
                <span className="etiqueta">Seguidores</span>
              </div>
              <div className="contador-item">
                <span className="numero">{followingCount}</span>
                <span className="etiqueta">Seguidos</span>
              </div>
            </div>

            <p className="descripcion-texto">
              {editData.description || "Sin descripción aún."}
            </p>
          </div>
        </div>
      </header>

      {/* TABS para cambiar entre publicaciones y etiquetas */}
      <nav className="perfil-tabs">
        <button
          className={`tab ${activeTab === "publicaciones" ? "activa" : ""}`}
          onClick={() => handleTabChange("publicaciones")}
        >
          Publicaciones
        </button>
        <button
          className={`tab ${activeTab === "etiquetas" ? "activa" : ""}`}
          onClick={() => handleTabChange("etiquetas")}
        >
          Etiquetas
        </button>
      </nav>

      {/* GRILLA DE POSTS */}
      <section className="perfil-grid">
        {posts.length > 0 ? (
          posts.map((post) => (
            <div
              key={post._id}
              className="post-item"
              onClick={() => handlePostClick(post._id)}
              style={{ cursor: "pointer" }}
            >
              <img
                src={post.imagenes && post.imagenes.length > 0 ? post.imagenes[0] : "https://via.placeholder.com/300"}
                alt={post.titulo}
                className="post-img"
              />
            </div>
          ))
        ) : (
          <p className="sin-posts">No hay publicaciones aún</p>
        )}
      </section>

      {/* FOOTER */}
      <footer className="perfil-footer">
        <Link to="/home" className="footer-icon">🏠</Link>
        <Link to="/search" className="footer-icon">🔍</Link>
        <Link to="/post" className="footer-icon center">➕</Link>
        <Link to="/reels" className="footer-icon">🎞️</Link>
        <Link to="/perfil" className="footer-icon">👤</Link>
      </footer>

      {/* MODAL DE EDICIÓN */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Editar perfil</h2>

            <label>Nombre:</label>
            <input
              type="text"
              value={editData.name}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, name: e.target.value }))
              }
            />

            <label>Descripción:</label>
            <textarea
              value={editData.description}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, description: e.target.value }))
              }
            />

            <label>Foto de perfil:</label>
            <div className="avatar-options">
              {avatarOptions.map((img) => (
                <img
                  key={img}
                  src={img}
                  alt="avatar"
                  className={`avatar-img ${
                    editData.profileImage === img ? "selected" : ""
                  }`}
                  onClick={() =>
                    setEditData((prev) => ({ ...prev, profileImage: img }))
                  }
                />
              ))}
            </div>

            <div className="modal-buttons">
              <button onClick={() => setShowEditModal(false)}>Cancelar</button>
              <button onClick={handleSave}>Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Perfil;
