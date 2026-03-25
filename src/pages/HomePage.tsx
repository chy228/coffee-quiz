import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import DecoButton from '../components/DecoButton';
export default function HomePage() {
  const [id, setId] = useState('');
  const { setPlayerId } = useGame();
  const navigate = useNavigate();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = id.trim();
    if (!trimmed) return;
    setPlayerId(trimmed);
    navigate('/quiz');
  }

  return (
    <div className="home-page">
      <div className="home-page__deco">
        <img
          src={`${import.meta.env.BASE_URL}glass-coffee-mug.svg`}
          alt=""
          className="home-page__boss"
          width={80}
          height={80}
        />
      </div>
      <h2 className="home-page__heading">Enter your name to start</h2>
      <form onSubmit={handleSubmit} className="home-page__form">
        <label htmlFor="player-id" className="home-page__label">
          Name
        </label>
        <input
          id="player-id"
          type="text"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Your name"
          className="home-page__input"
          autoFocus
        />
        <DecoButton type="submit" variant="primary" disabled={!id.trim()}>
          Start Quiz
        </DecoButton>
      </form>
    </div>
  );
}
