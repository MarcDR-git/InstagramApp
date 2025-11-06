import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// 🔹 Importa las páginas desde components (no pages)
import Perfil from "./components/Perfil";
import Home from "./components/Home";
import Login from "./components/Login";
import Post from "./components/Post";
import Search from "./components/Search";
import Reels from "./components/Reels";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/post" element={<Post />} />
        <Route path="/search" element={<Search />} />
        <Route path="/reels" element={<Reels />} />
      </Routes>
    </Router>
  );
}

export default App;
