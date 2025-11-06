import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./cssSearch.css";
import "./general.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searchType, setSearchType] = useState("users"); // "users" o "posts"
  const navigate = useNavigate();

  // 🔎 Lógica de búsqueda
  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      return;
    }

    const fetchResults = async () => {
      try {
        const endpoint =
          searchType === "users"
            ? `${API_URL}/api/users/search?query=${query}`
            : `${API_URL}/api/posts/search?query=${query}`;

        const response = await fetch(endpoint);
        if (!response.ok) throw new Error("Error en la búsqueda");

        const data = await response.json();
        setResults(Array.isArray(data) ? data : []);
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
        <div className="back-icon" onClick={() => navigate("/")}>←</div>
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
          <div className="recientes-top">
            <h3>Realice la búsqueda</h3>
          </div>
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

      {/* FOOTER con navegación segura */}
      <footer className="perfil-footer">
        <Link to="/" className="footer-icon">🏠</Link>
        <Link to="/search" className="footer-icon">🔍</Link>
        <Link to="/post" className="footer-icon center">➕</Link>
        <Link to="/reels" className="footer-icon">🎞️</Link>
        <Link to="/perfil" className="footer-icon">👤</Link>
      </footer>
    </div>
  );
}

export default Search;
