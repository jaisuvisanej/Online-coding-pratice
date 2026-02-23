import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, ChevronRight, Clock } from 'lucide-react';
import './ChallengeCard.css';

const CATEGORY_EMOJI = { HTML: '🌐', CSS: '🎨', JS: '⚡' };

export default function ChallengeCard({ challenge, attemptsLeft, isCompleted, isLocked }) {
  const { id, title, description, category, difficulty } = challenge;
  const locked = isLocked || attemptsLeft === 0;

  return (
    <Link
      to={locked && !isCompleted ? '#' : `/practice/${id}`}
      className={`challenge-card ${isCompleted ? 'card-completed' : ''} ${locked && !isCompleted ? 'card-locked' : ''}`}
      onClick={(e) => { if (locked && !isCompleted) e.preventDefault(); }}
    >
      {/* Top Row */}
      <div className="card-top">
        <div className="card-emoji">{CATEGORY_EMOJI[category]}</div>
        <div className="card-badges">
          <span className={`tag tag-${category.toLowerCase()}`}>{category}</span>
          <span className={`tag tag-${difficulty.toLowerCase()}`}>{difficulty}</span>
        </div>
        <div className="card-status">
          {isCompleted ? (
            <CheckCircle2 size={20} className="status-icon-check" />
          ) : locked ? (
            <Lock size={18} className="status-icon-lock" />
          ) : (
            <div className="status-indicator" />
          )}
        </div>
      </div>

      {/* Content */}
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{description.split('\n')[0].replace(/[*`]/g, '').trim()}</p>

      {/* Footer */}
      <div className="card-footer">
        {isCompleted ? (
          <span className="card-footer-completed">Completed ✓</span>
        ) : locked ? (
          <span className="card-footer-locked"><Lock size={13} /> No attempts left</span>
        ) : (
          <span className="card-footer-attempts">
            <Clock size={13} />
            {attemptsLeft}/5 attempts left
          </span>
        )}
        {!locked && !isCompleted && (
          <span className="card-footer-cta">Practice <ChevronRight size={14} /></span>
        )}
      </div>

      {/* Completed overlay */}
      {isCompleted && <div className="card-completed-overlay" />}
    </Link>
  );
}
