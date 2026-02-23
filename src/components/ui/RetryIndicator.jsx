import './RetryIndicator.css';

export default function RetryIndicator({ attemptsLeft = 5, max = 5 }) {
  return (
    <div className="retry-indicator">
      <span className="retry-label">Attempts Left</span>
      <div className="retry-dots">
        {Array.from({ length: max }, (_, i) => (
          <div
            key={i}
            className={`retry-dot ${i < attemptsLeft ? 'retry-dot-active' : 'retry-dot-used'}`}
            title={i < attemptsLeft ? 'Attempt available' : 'Attempt used'}
          />
        ))}
      </div>
      <span className={`retry-count ${attemptsLeft === 0 ? 'retry-count-zero' : attemptsLeft <= 2 ? 'retry-count-low' : ''}`}>
        {attemptsLeft}/{max}
      </span>
    </div>
  );
}
