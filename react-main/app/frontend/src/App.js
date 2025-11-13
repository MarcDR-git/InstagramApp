import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Register from "./components/Register";
import Login from "./components/Login";
import Post from "./components/Post";
import Reels from "./components/Reels";
import Home from "./components/Home";
import Perfil from "./components/Perfil";
import PerfilExterno from "./components/PerfilExterno"; // 🔹 nuevo import
import Search from "./components/Search";
import UnicReel from "./components/UnicReel"; // 🔹 nuevo import


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/perfil/:id" element={<PerfilExterno />} /> {/* 🔹 ruta nueva */}
        <Route path="/unicReel/:id" element={<UnicReel />} />
        <Route path="/post" element={<Post />} />
        <Route path="/search" element={<Search />} />
        <Route path="/reels" element={<Reels />} />
      </Routes>
    </Router>
  );
}

export default App;






