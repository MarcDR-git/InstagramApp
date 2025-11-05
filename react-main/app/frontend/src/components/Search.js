import React, { useState, useEffect } from "react";
import "./Search.css";

function Search({ setPage }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // Lógica de búsqueda
  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      return;
    }

    // Llamada al backend
    const fetchUsers = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/users/search?query=${query}`);        const data = await response.json();
        setResults(data);
      } catch (error) {
        console.error("Error al buscar usuarios:", error);
      }
    };

    // Delay para no hacer llamadas por cada tecla
    const delay = setTimeout(fetchUsers, 400);
    return () => clearTimeout(delay);
  }, [query]);

  return (
    <div className="buscador-container">
      {/* HEADER */}
      <header className="buscador-header">
        <div className="back-icon" onClick={() => setPage("home")}>←</div>
        <input
          type="text"
          placeholder="Buscar usuarios"
          className="input-buscar"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>

      {/* RESULTADOS */}
      <section className="recientes-section">
        {query.trim() === "" ? (
          <>
            <div className="recientes-top">
              <h3>Recientes</h3>
              <span className="ver-todo">Ver todo</span>
            </div>
            {/* Aquí tus recientes fijos */}
          </>
        ) : (
          <>
            <h3>Resultados</h3>
            {results.length > 0 ? (
              results.map((user) => (
                <div key={user._id} className="reciente-item">                  <div className="reciente-foto"></div>
                  <div className="reciente-info">
                    <span className="usuario">@{user.username}</span>
                    <span className="nombre">{user.name}</span>
                  </div>
                </div>
              ))
            ) : (
              <p>No se encontraron usuarios</p>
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
