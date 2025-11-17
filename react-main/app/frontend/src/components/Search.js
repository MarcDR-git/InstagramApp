import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./cssSearch.css";
import "./general.css";

function Search({ setPage }) {
  const [query, setQuery] = useState(""); 
  const [results, setResults] = useState([]); 
  const [searchType, setSearchType] = useState("users");
  const [lastSearch, setLastSearch] = useState(""); // Guarda la última búsqueda realizada

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000"; 
  const navigate = useNavigate(); 

  // Usuario actual desde localStorage
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const currentUserId = storedUser?.id || storedUser?._id;

  // Limpiar resultados y query al cambiar el tipo de búsqueda
  useEffect(() => {
    setResults([]);
    setQuery("");
  }, [searchType]);

  // Buscar resultados
  useEffect(() => {
    if (!query.trim() && searchType !== "following") {
      setResults([]);
      return;
    }

    const fetchResults = async () => {
      try {
        let endpoint = "";

        // Definir endpoint según el tipo de búsqueda
        if (searchType === "users") {
          endpoint = `${API_URL}/api/users/search?query=${encodeURIComponent(query)}`;
        } else if (searchType === "posts") {
          endpoint = `${API_URL}/api/posts/search?query=${encodeURIComponent(query)}`;
        } else if (searchType === "hashtags") {
          endpoint = `${API_URL}/api/posts/searchByHashtag?hashtag=${encodeURIComponent(query.replace("#", ""))}`;
        } else if (searchType === "following") {
          if (!currentUserId) {
            console.warn("No se encontró el usuario en localStorage");
            setResults([]);
            return;
          }
          endpoint = `${API_URL}/api/users/following?userId=${currentUserId}`;
        }

        if (!endpoint) return;

        const response = await fetch(endpoint);
        const data = await response.json();

        // Guardar última búsqueda
        if (searchType !== "following" && query.trim() !== "") {
          setLastSearch(query);
          localStorage.setItem(`lastSearch_${searchType}`, query);
        }

        // Marcar si se siguen o no
        if (searchType === "users" || searchType === "following") {
          const followingRes = await fetch(`${API_URL}/api/users/following?userId=${currentUserId}`);
          const followingData = await followingRes.json();
          const followingIds = followingData.map(u => u._id);

          const processed = data.map(u => ({
            ...u,
            isFollowing: followingIds.includes(u._id), // Marcar si el usuario actual sigue a este usuario
          }));
          setResults(processed);
        } else {
          setResults(data);
        }
      } catch (error) {
        console.error("Error al buscar:", error);
      }
    };

    const delay = setTimeout(fetchResults, 400);
    return () => clearTimeout(delay);
  }, [query, searchType, currentUserId, API_URL]);

  // Función para seguir o dejar de seguir a un usuario
  const handleFollow = async (targetUserId) => {
    try {
      if (!currentUserId) {
        alert("Error: no se encontró la sesión activa. Inicia sesión de nuevo.");
        return;
      }

      const response = await fetch(`${API_URL}/api/users/${targetUserId}/follow`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: currentUserId }),
      });

      const data = await response.json();
      // Actualizar el estado de los resultados
      setResults((prev) =>
        prev.map((u) =>
          u._id === targetUserId ? { ...u, isFollowing: data.following } : u
        )
      );
    } catch (error) {
      console.error("Error al seguir:", error);
    }
  };

  // Mostrar todos los registros
  const handleShowAll = () => {
    setQuery("");
    fetchAllResults();
  };

  const fetchAllResults = async () => {
    try {
      let endpoint = "";
      if (searchType === "users") {
        endpoint = `${API_URL}/api/users/`;
      } else if (searchType === "posts" || searchType === "hashtags") {
        endpoint = `${API_URL}/api/posts/`;
      } else return;

      const response = await fetch(endpoint);
      const data = await response.json();

      if (searchType === "users") {
        const followingRes = await fetch(`${API_URL}/api/users/following?userId=${currentUserId}`);
        const followingData = await followingRes.json();
        const followingIds = followingData.map(u => u._id);

        const processed = data.map(u => ({
          ...u,
          isFollowing: followingIds.includes(u._id),
        }));
        setResults(processed);
      } else {
        setResults(data);
      }
    } catch (error) {
      console.error("Error al cargar todos los registros:", error);
    }
  };

  // Ejecutar la última búsqueda guardada
  const handleLastSearch = () => {
    const savedQuery = localStorage.getItem(`lastSearch_${searchType}`);
    if (savedQuery) setQuery(savedQuery);
  };

  // Redirigir a un post individual (UnicReel)
  const handlePostClick = (postId) => {
    navigate(`/unicreel/${postId}`);
  };

  return (
    <div className="buscador-container">
      {/* HEADER */}
      <header className="buscador-header">
        {/* Botón para volver a home */}
        <div className="back-icon" onClick={() => navigate("/home")}>←</div>
        {searchType !== "following" && (
          <>
            {/* Input de búsqueda */}
            <input
              type="text"
              placeholder={`Buscar ${
                searchType === "users"
                  ? "usuarios"
                  : searchType === "posts"
                  ? "posts"
                  : searchType === "hashtags"
                  ? "por hashtag (#ejemplo)"
                  : ""
              }`}
              className="input-buscar"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="extra-buttons">
              {/* Mostrar todos los registros */}
              <button onClick={handleShowAll}>Mostrar todos</button>
              {/* Ejecutar última búsqueda si existe */}
              {localStorage.getItem(`lastSearch_${searchType}`) && (
                <button onClick={handleLastSearch}>Última búsqueda</button>
              )}
            </div>
          </>
        )}
      </header>

      {/* TOGGLE DE TIPOS DE BÚSQUEDA */}
      <div className="toggle-container">
        <div className="toggle-group">
          <button
            className={`toggle-btn ${searchType === "users" ? "activo" : ""}`}
            onClick={() => setSearchType("users")}
          >
            Usuarios
          </button>
          <button
            className={`toggle-btn ${searchType === "following" ? "activo" : ""}`}
            onClick={() => setSearchType("following")}
          >
            Siguiendo
          </button>
        </div>

        <div className="toggle-group">
          <button
            className={`toggle-btn ${searchType === "posts" ? "activo" : ""}`}
            onClick={() => setSearchType("posts")}
          >
            Posts
          </button>
          <button
            className={`toggle-btn ${searchType === "hashtags" ? "activo" : ""}`}
            onClick={() => setSearchType("hashtags")}
          >
            Hashtags
          </button>
        </div>
      </div>

      {/* RESULTADOS */}
      <section className="recientes-section">
        {searchType !== "following" && query.trim() === "" && results.length === 0 ? (
          <div className="recientes-top">
            <h3>Realice la búsqueda</h3>
          </div>
        ) : (
          <>
            <h3>
              {searchType === "users"
                ? "Resultados (Usuarios)"
                : searchType === "following"
                ? "Usuarios que sigues"
                : searchType === "posts"
                ? "Resultados (Posts)"
                : "Resultados (Hashtags)"}
            </h3>

            {results.length > 0 ? (
              results.map((item) =>
                searchType === "users" || searchType === "following" ? (
                  <div key={item._id} className="reciente-item">
                    {/* Link al perfil del usuario */}
                    <Link
                      to={`/perfil/${item._id}`}
                      className="reciente-info-link"
                      style={{ textDecoration: "none", color: "inherit", flex: 1 }}
                    >
                      <img
                        src={item.profileImage || "/avatars/avatar1.png"}
                        alt={item.username}
                        className="reciente-foto"
                      />
                      <div className="reciente-info">
                        <span className="usuario">@{item.username}</span>
                        <span className="nombre">{item.name || item.email}</span>
                      </div>
                    </Link>
                    {/* Botón seguir y dejar de seguir */}
                    {item._id !== currentUserId && (
                      <button
                        className="seguir-btn"
                        onClick={() => handleFollow(item._id)}
                      >
                        {item.isFollowing ? "Siguiendo" : "Seguir"}
                      </button>
                    )}
                  </div>
                ) : (
                  // Mostrar posts
                  <div
                    key={item._id}
                    className="post-item"
                    onClick={() => handlePostClick(item._id)}
                    style={{ cursor: "pointer" }}
                  >
                    {item.imagenes && item.imagenes.length > 0 && (
                      <img
                        src={item.imagenes[0]}
                        alt={item.titulo}
                        className="post-img"
                      />
                    )}
                    {item.url_imagen && !item.imagenes?.length && (
                      <img
                        src={item.url_imagen}
                        alt={item.titulo}
                        className="post-img"
                      />
                    )}
                    <div className="post-info">
                      <span className="post-titulo">{item.titulo}</span>
                      <p className="post-contenido">{item.contenido}</p>
                      {item.hashtags?.length > 0 && (
                        <div className="post-hashtags">
                          {item.hashtags.map((tag, i) => (
                            <span key={i} className="hashtag">#{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )
              )
            ) : (
              <p>
                {searchType === "following"
                  ? "No sigues a ningún usuario aún."
                  : `No se encontraron resultados para ${
                      searchType === "hashtags" ? "ese hashtag" : searchType
                    }`}
              </p>
            )}
          </>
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
    </div>
  );
}

export default Search;
