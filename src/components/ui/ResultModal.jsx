import './ResultModal.css';
import { CheckCircle2, XCircle, RefreshCw, ChevronRight, Lightbulb, Lock } from 'lucide-react';
import Button from './Button';

export default function ResultModal({ result, attemptsLeft, hint, onRetry, onNext, onClose, isLocked, userScore, onRefill }) {
  if (!result) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={`modal-header ${result.pass ? 'modal-header-pass' : isLocked ? 'modal-header-locked' : 'modal-header-fail'}`}>
          <div className="modal-icon">
            {result.pass ? <CheckCircle2 size={40} /> : isLocked ? <Lock size={40} /> : <XCircle size={40} />}
          </div>
          <div>
            <h2 className="modal-title">
              {result.pass ? '🎉 Challenge Passed!' : isLocked ? 'No Attempts Left' : 'Not Quite Right'}
            </h2>
            <p className="modal-subtitle">{result.message}</p>
          </div>
        </div>

        {/* Body */}
        <div className="modal-body">
          {!result.pass && !isLocked && (
            <div className="modal-attempts">
              <span className="modal-attempts-label">Attempts Remaining</span>
              <div className="modal-dots">
                {Array.from({ length: 5 }, (_, i) => (
                  <div key={i} className={`modal-dot ${i < attemptsLeft ? 'dot-active' : 'dot-used'}`} />
                ))}
              </div>
              <span className={`modal-attempts-num ${attemptsLeft <= 2 ? 'num-low' : ''}`}>{attemptsLeft} left</span>
            </div>
          )}

          {isLocked && (
            <div className="modal-locked-msg">
              <Lock size={16} />
              You've used all 5 attempts on this challenge.
              {userScore >= 10
                ? ' Spend 10 points to refill your attempts and try again!'
                : ' You need at least 10 points to refill attempts.'}
            </div>
          )}

          {hint && !result.pass && (
            <div className="modal-hint">
              <Lightbulb size={16} className="hint-icon" />
              <div>
                <p className="hint-label">Hint</p>
                <p className="hint-text">{hint}</p>
              </div>
            </div>
          )}

          {result.pass && (
            <div className="modal-success-info">
              <div className="success-stat">
                <span className="success-stat-num">+10</span>
                <span className="success-stat-label">Points Earned</span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="modal-footer">
          {result.pass ? (
            <>
              <Button variant="ghost" onClick={onClose}>Close</Button>
              <Button variant="primary" icon={ChevronRight} onClick={onNext}>Next Challenge</Button>
            </>
          ) : isLocked ? (
            <>
              <Button variant="ghost" onClick={onClose}>Close</Button>
              {userScore >= 10 ? (
                <Button variant="primary" icon={RefreshCw} onClick={onRefill}>Refill Attempts (-10 pts)</Button>
              ) : (
                <Button variant="secondary" icon={ChevronRight} onClick={onNext}>Try Another</Button>
              )}
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={onClose}>Cancel</Button>
              <Button variant="primary" icon={RefreshCw} onClick={onRetry}>Try Again</Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
