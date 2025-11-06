import React, { useState, useEffect } from "react";
import "./cssSearch.css";

function Search({ setPage }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searchType, setSearchType] = useState("users"); // 👈 "users" o "posts"

  // Lógica de búsqueda
  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      return;
    }

    const fetchResults = async () => {
      try {
        const endpoint =
          searchType === "users"
            ? `http://localhost:5000/api/users/search?query=${query}`
            : `http://localhost:5000/api/posts/search?query=${query}`;

        const response = await fetch(endpoint);
        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error("Error al buscar:", error);
      }
    };

    const delay = setTimeout(fetchResults, 400);
    return () => clearTimeout(delay);
  }, [query, searchType]);

  return (
    <div className="buscador-container">
      {/* HEADER */}
      <header className="buscador-header">
        <div className="back-icon" onClick={() => setPage("home")}>←</div>
        <input
          type="text"
          placeholder={`Buscar ${searchType === "users" ? "usuarios" : "posts"}`}
          className="input-buscar"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>

      {/* Toggle entre usuarios y posts */}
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
      </div>

      {/* RESULTADOS */}
      <section className="recientes-section">
        {query.trim() === "" ? (
          <>
            <div className="recientes-top">
              <h3>Recientes</h3>
              <span className="ver-todo">Ver todo</span>
            </div>
            {/* Aquí podrías mostrar recientes según tipo */}
          </>
        ) : (
          <>
            <h3>Resultados ({searchType === "users" ? "Usuarios" : "Posts"})</h3>
            {results.length > 0 ? (
              results.map((item) =>
                searchType === "users" ? (
                  <div key={item._id} className="reciente-item">
                    <div className="reciente-foto"></div>
                    <div className="reciente-info">
                      <span className="usuario">@{item.username}</span>
                      <span className="nombre">{item.name}</span>
                    </div>
                  </div>
                ) : (
                  <div key={item._id} className="post-item">
                    <div className="post-info">
                      <span className="post-titulo">{item.titulo}</span>
                      <p className="post-contenido">{item.contenido}</p>
                    </div>
                  </div>
                )
              )
            ) : (
              <p>No se encontraron {searchType === "users" ? "usuarios" : "posts"}</p>
            )}
          </>
        )}
      </section>

      {/* FOOTER */}
      <footer className="perfil-footer">
        <div className="footer-icon" onClick={() => setPage("home")}>🏠</div>
        <div className="footer-icon activa" onClick={() => setPage("search")}>🔍</div>
        <div className="footer-icon" onClick={() => setPage("post")}>➕</div>
        <div className="footer-icon" onClick={() => setPage("reels")}>🎞️</div>
        <div className="footer-icon" onClick={() => setPage("perfil")}>👤</div>
      </footer>
    </div>
  );
}

export default Search;
