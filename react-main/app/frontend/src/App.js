import React, { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Post from "./components/Post";
import Reels from "./components/Reels";
import Home from "./components/Home";
import Perfil from "./components/Perfil";
import Search from "./components/Search";

function App() {
  const [page, setPage] = useState("perfil");

  return (
    <div>
      {page === "login" && <Login setPage={setPage} />}
      {page === "register" && <Register setPage={setPage} />}
      {page === "home" && <Home setPage={setPage} />}
      {page === "post" && <Post setPage={setPage} />}
      {page === "reels" && <Reels setPage={setPage} />}
      {page === "perfil" && <Perfil setPage={setPage} />}
      {page === "search" && <Search setPage={setPage} />}
    </div>
  );
}

export default App;


