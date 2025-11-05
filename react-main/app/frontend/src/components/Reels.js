import React, { useState, useRef, useEffect } from "react";
import "./cssReels.css";
import './general.css';

const reelsData = [
  { id: 1, video: "https://www.w3schools.com/html/mov_bbb.mp4", user: "@neonuser", caption: "Vibra con el código 💻⚡", likes: 0, comments: [] },
  { id: 2, video: "https://www.w3schools.com/html/movie.mp4", user: "@techgirl", caption: "Otro día, otro bug solucionado 🐛🚀", likes: 0, comments: [] },
  { id: 3, video: "https://www.w3schools.com/html/mov_bbb.mp4", user: "@devworld", caption: "Modo focus 🔥", likes: 0, comments: [] },
];

export default function Reels() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liked, setLiked] = useState({});
  const [openCommentBox, setOpenCommentBox] = useState(false);
  const [currentComment, setCurrentComment] = useState("");
  const [comments, setComments] = useState({});
  const actionsRefs = useRef({});
  const commentBoxRefs = useRef({});

  const handleScroll = (e) => {
    const scrollPosition = e.target.scrollTop;
    const windowHeight = window.innerHeight;
    const newIndex = Math.round(scrollPosition / windowHeight);
    setCurrentIndex(newIndex);
  };

  const toggleLike = (id) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCommentBox = (id) => {
    setOpenCommentBox((prev) => !prev);
    setTimeout(() => updateButtonPosition(id), 50); // Actualiza posición tras abrir/cerrar
  };

  const handleSendComment = (reelId) => {
    if (!currentComment.trim()) return;
    setComments((prev) => ({
      ...prev,
      [reelId]: [...(prev[reelId] || []), currentComment],
    }));
    setCurrentComment("");
    setTimeout(() => updateButtonPosition(reelId), 50); // Actualiza posición tras agregar comentario
  };

  const updateButtonPosition = (reelId) => {
    const box = commentBoxRefs.current[reelId];
    const actions = actionsRefs.current[reelId];
    if (actions) {
      if (openCommentBox && box) {
        actions.style.bottom = `${box.offsetHeight + 15}px`; // Botones arriba de la caja
      } else {
        actions.style.bottom = "15px"; // Posición natural al cerrar
      }
    }
  };

  // Cada vez que cambia la lista de comentarios o se abre/cierra la caja, actualizamos la posición
  useEffect(() => {
    const reelId = reelsData[currentIndex]?.id;
    if (reelId) updateButtonPosition(reelId);
  }, [comments, openCommentBox, currentIndex]);

  useEffect(() => {
    const handleResize = () => updateButtonPosition(reelsData[currentIndex]?.id);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentIndex]);

  return (
    <div className="reels-container" onScroll={handleScroll}>
      {reelsData.map((reel, index) => (
        <div key={reel.id} className="reel">
          <video
            src={reel.video}
            className="reel-video"
            loop
            autoPlay={index === currentIndex}
            muted
          />

          <div className="reel-overlay">
            <div className="reel-info">
              <h3 className="reel-user">{reel.user}</h3>
              <p className="reel-caption">{reel.caption}</p>
            </div>

            <div
              className="reel-actions"
              ref={(el) => (actionsRefs.current[reel.id] = el)}
            >
              <button
                className={`icon-btn heart ${liked[reel.id] ? "liked" : ""}`}
                onClick={() => toggleLike(reel.id)}
              >
                {liked[reel.id] ? "❤️" : "🤍"}
              </button>
              <span>{reel.likes + (liked[reel.id] ? 1 : 0)}</span>

              <button className="icon-btn" onClick={() => toggleCommentBox(reel.id)}>
                💬
              </button>
              <span>{(comments[reel.id] || []).length}</span>

              <button className="icon-btn">🔗</button>
            </div>
          </div>

          {openCommentBox && index === currentIndex && (
            <div
              className="comment-box"
              ref={(el) => (commentBoxRefs.current[reel.id] = el)}
            >
              <div className="comment-input-container">
                <input
                  type="text"
                  placeholder="Escribe un comentario..."
                  value={currentComment}
                  onChange={(e) => setCurrentComment(e.target.value)}
                />
                <button onClick={() => handleSendComment(reel.id)}>Enviar</button>
              </div>

              <div className="comment-list">
                {(comments[reel.id] || []).map((c, i) => (
                  <p key={i} className="comment-item">💬 {c}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

