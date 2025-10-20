import React, { useState } from 'react';
import './cssHome.css';

function Home() {
  const [likedPosts, setLikedPosts] = useState([]);

  const posts = [
    { id: 1, image: 'https://picsum.photos/600/400?1', user: 'alex' },
    { id: 2, image: 'https://picsum.photos/600/400?2', user: 'maria' },
    { id: 3, image: 'https://picsum.photos/600/400?3', user: 'lucas' },
    { id: 4, image: 'https://picsum.photos/600/400?4', user: 'sofia' },
    { id: 5, image: 'https://picsum.photos/600/400?5', user: 'diego' },
  ];

  const toggleLike = (id) => {
    setLikedPosts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  return (
    <div className="home-container">
      {/* HEADER */}
      <header className="home-header">
        <div className="logo">📸 InstaClone</div>
        <button className="chat-btn">💬</button>
      </header>

      {/* FEED */}
      <main className="feed">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <div className="post-header">
              <span className="user">@{post.user}</span>
            </div>
            <img src={post.image} alt="post" className="post-image" />
            <div className="post-actions">
              <button
                className={`circle-btn like-btn ${likedPosts.includes(post.id) ? 'liked' : ''}`}
                onClick={() => toggleLike(post.id)}
              >
                ❤️
              </button>
              <button className="circle-btn share-btn">🔄</button>
            </div>
          </div>
        ))}
      </main>

      {/* NAVBAR INFERIOR */}
      <nav className="bottom-nav">
        <button className="circle-btn add-btn">➕</button>
        <button className="circle-btn profile-btn">🧑‍🦱</button>
      </nav>
    </div>
  );
}

export default Home;
