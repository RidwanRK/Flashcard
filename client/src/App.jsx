import { useMemo, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [topic, setTopic] = useState("");
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [flipped, setFlipped] = useState(() => new Set());

  const suggestions = useMemo(
    () => [
      'React Hooks',
      'Photosynthesis',
      'World War II',
      'Data Structures',
      'Python Basics',
      'Machine Learning',
    ],
    []
  );

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    setFlipped(new Set());
    setFlashcards([]);

    try {
      const baseUrl = import.meta.env.VITE_API_URL || '';
      const response = await axios.post(`${baseUrl}/generate`, { topic });
      setFlashcards(response.data.flashcards || []);
    } catch (error) {
      console.error('Error generating cards:', error);
      alert('Something went wrong!');
    }
    setLoading(false);
  };

  const toggleFlip = (idx) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="app">
      <header className="header">
        <div className="title-wrap">
          <span className="logo">⚡</span>
          <h1 className="title">AI Flashcard Generator</h1>
        </div>
        <p className="subtitle">Generate study cards instantly. Click a card to flip.</p>
      </header>

      <main className="container">
        <section className="input-area">
          <div className="input-shell">
            <input
              type="text"
              placeholder="Try ‘React Hooks’, ‘Photosynthesis’, or your own topic…"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleGenerate();
              }}
            />
            <button onClick={handleGenerate} disabled={loading || !topic.trim()} className="cta">
              {loading ? (
                <span className="spinner" aria-label="loading" />
              ) : (
                'Create Cards'
              )}
            </button>
          </div>

          <div className="suggestions">
            {suggestions.map((s, i) => (
              <button
                key={i}
                className="pill"
                onClick={() => setTopic(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </section>

        {flashcards.length > 0 && (
          <div className="stats">
            <span>{flashcards.length} cards</span>
            <span>Topic: {topic}</span>
          </div>
        )}

        <section className="grid">
          {flashcards.map((card, index) => {
            const isFlipped = flipped.has(index);
            return (
              <article
                key={index}
                className={`card ${isFlipped ? 'flipped' : ''}`}
                style={{ animationDelay: `${index * 60}ms` }}
                onClick={() => toggleFlip(index)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFlip(index);
                  }
                }}
                aria-label={`Flashcard ${index + 1}`}
              >
                <div className="card-inner">
                  <div className="card-face card-front">
                    <h3>Question</h3>
                    <p>{card.question}</p>
                    <div className="hint">Click to reveal answer</div>
                  </div>
                  <div className="card-face card-back">
                    <h3>Answer</h3>
                    <p>{card.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      {loading && (
        <div className="loading-overlay" aria-hidden>
          <div className="loader" />
        </div>
      )}

      <footer className="footer">
        <span>Pro tip: Use Enter to generate quickly.</span>
      </footer>
    </div>
  );
}

export default App;