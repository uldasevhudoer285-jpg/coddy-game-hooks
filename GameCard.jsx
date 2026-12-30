import React, { useEffect, useState } from 'react';

export default function GameCard({ name, emoji, genre }) {
  const [likes, setLikes] = useState(0);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => { document.title = `${likes} like`; }, [likes]);
  useEffect(() => { console.log('Карточка появилась'); }, []);

  return (
    <article className="card">
      <div className="emoji" aria-hidden="true">{emoji}</div>
      <h2>{name}</h2><p>{genre}</p>
      <div className="actions">
        <button type="button" onClick={() => setLikes(count => count + 1)} aria-label={`Лайков: ${likes}`}>👍 {likes}</button>
        <button type="button" className={favorite ? 'active' : ''} aria-pressed={favorite} onClick={() => setFavorite(value => !value)}>{favorite ? '⭐ В избранном' : '☆ В избранное'}</button>
      </div>
    </article>
  );
}
