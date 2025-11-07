import React, { useState, useEffect } from "react";
import "./cssSearch.css";
import "./general.css";

function Search({ setPage }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searchType, setSearchType] = useState("users"); // "users" | "posts" | "following"

  // Obtener usuario actual desde localStorage
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const currentUserId = storedUser?.id;

  // 🔹 Limpiar resultados cuando se cambia el tipo de búsqueda
  useEffect(() => {
    setResults([]);
    setQuery("");
  }, [searchType]);

  // 🔹 Lógica de búsqueda
  useEffect(() => {
    // Evitar llamadas innecesarias
    if (searchType !== "following" && query.trim() === "") {
      setResults([]);
      return;
    }

    const fetchResults = async () => {
      try {
        let endpoint = "";

        if (searchType === "users") {
          endpoint = `http://localhost:5000/api/users/search?query=${encodeURIComponent(
            query
          )}`;
        } else if (searchType === "posts") {
          endpoint = `http://localhost:5000/api/posts/search?query=${encodeURIComponent(
            query
          )}`;
        } else if (searchType === "following") {
          if (!currentUserId) {
            console.warn("No se encontró el usuario en localStorage");
            setResults([]);
            return;
          }
          endpoint = `http://localhost:5000/api/users/following?userId=${currentUserId}`;
        }

        if (!endpoint) return;

        const response = await fetch(endpoint);
        const data = await response.json();

        // Aseguramos que cada usuario tenga la propiedad isFollowing
        if (searchType === "users" || searchType === "following") {
          const processed = data.map((u) => ({
            ...u,
            isFollowing: u.isFollowing ?? false,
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
  }, [query, searchType, currentUserId]);

  // 🔹 Seguir / dejar de seguir
  const handleFollow = async (targetUserId) => {
    try {
      if (!currentUserId) {
        alert("Error: no se encontró la sesión activa. Inicia sesión de nuevo.");
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/users/${targetUserId}/follow`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: currentUserId }),
        }
      );

      const data = await response.json();
      console.log(data.message);

      // Actualizar visualmente el estado de seguimiento
      setResults((prev) =>
        prev.map((u) =>
          u._id === targetUserId ? { ...u, isFollowing: data.following } : u
        )
      );
    } catch (error) {
      console.error("Error al seguir:", error);
    }
  };

  return (
    <div className="buscador-container">
      {/* HEADER */}
      <header className="buscador-header">
        <div className="back-icon" onClick={() => setPage("home")}>
          ←
        </div>
        {searchType !== "following" && (
          <input
            type="text"
            placeholder={`Buscar ${
              searchType === "users" ? "usuarios" : "posts"
            }`}
            className="input-buscar"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        )}
      </header>

      {/* Toggle entre usuarios, posts y siguiendo */}
      <div className="toggle-container">
        <button
          className={`toggle-btn ${searchType === "users" ? "activo" : ""}`}
          onClick={() => setSearchType("users")}
        >
          Usuarios
        </button>
        <button
          className={`toggle-btn ${searchType === "posts" ? "activo" : ""}`}
          onClick={() => setSearchType("posts")}
        >
          Posts
        </button>
        <button
          className={`toggle-btn ${searchType === "following" ? "activo" : ""}`}
          onClick={() => setSearchType("following")}
        >
          Siguiendo
        </button>
      </div>

      {/* RESULTADOS */}
      <section className="recientes-section">
        {searchType !== "following" && query.trim() === "" ? (
          <div className="recientes-top">
            <h3>Realice la búsqueda</h3>
          </div>
        ) : (
          <>
            <h3>
              {searchType === "users"
                ? "Resultados (Usuarios)"
                : searchType === "posts"
                ? "Resultados (Posts)"
                : "Usuarios que sigues"}
            </h3>

            {results.length > 0 ? (
              results.map((item) =>
                searchType === "posts" ? (
                  <div key={item._id} className="post-item">
                    <div className="post-info">
                      <span className="post-titulo">{item.titulo}</span>
                      <p className="post-contenido">{item.contenido}</p>
                    </div>
                  </div>
                ) : (
                  <div key={item._id} className="reciente-item">
                    <div className="reciente-foto"></div>
                    <div className="reciente-info">
                      <span className="usuario">@{item.username}</span>
                      <span className="nombre">{item.name || item.email}</span>
                    </div>
                    {item._id !== currentUserId && (
                      <button
                        className="seguir-btn"
                        onClick={() => handleFollow(item._id)}
                      >
                        {item.isFollowing ? "Siguiendo" : "Seguir"}
                      </button>
                    )}
                  </div>
                )
              )
            ) : (
              <p>
                {searchType === "following"
                  ? "No sigues a ningún usuario aún."
                  : `No se encontraron ${
                      searchType === "users" ? "usuarios" : "posts"
                    }`}
              </p>
            )}
          </>
        )}
      </section>

      {/* FOOTER */}
      <footer className="perfil-footer">
        <div className="footer-icon" onClick={() => setPage("home")}>
          🏠
        </div>
        <div className="footer-icon activa" onClick={() => setPage("search")}>
          🔍
        </div>
        <div className="footer-icon" onClick={() => setPage("post")}>
          ➕
        </div>
        <div className="footer-icon" onClick={() => setPage("reels")}>
          🎞️
        </div>
        <div className="footer-icon" onClick={() => setPage("perfil")}>
          👤
        </div>
      </footer>
    </div>
  );
}

export default Search;
