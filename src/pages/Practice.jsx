import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ui/Toast';
import { getChallengeById, challenges } from '../data/challenges';
import CodeEditor from '../components/editor/CodeEditor';
import PreviewPanel from '../components/editor/PreviewPanel';
import RetryIndicator from '../components/ui/RetryIndicator';
import ResultModal from '../components/ui/ResultModal';
import Button from '../components/ui/Button';
import { Play, Send, ChevronLeft, Lightbulb, BookOpen, Eye, EyeOff } from 'lucide-react';
import './Practice.css';

export default function Practice() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getAttemptsLeft, useAttempt: consumeAttempt, markCompleted, isCompleted, isAuthenticated, refillAttempts, currentUser } = useAuth();
  const toast = useToast();

  const challenge = getChallengeById(id);
  const previewRef = useRef(null);

  const [code, setCode] = useState(challenge?.starterCode || '');
  const [modalData, setModalData] = useState(null);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHints, setShowHints] = useState(false);
  const [hintIdx, setHintIdx] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const attemptsLeft = getAttemptsLeft(id);
  const isChallengeCompleted = isCompleted(id);
  const isLocked = attemptsLeft === 0 && !isChallengeCompleted;

  useEffect(() => {
    if (!isAuthenticated) navigate('/login');
    if (!challenge) navigate('/challenges');
  }, [isAuthenticated, challenge, navigate]);

  if (!challenge) return null;

  const handleRun = () => {
    previewRef.current?.run(code);
    toast.info('Code updated in preview.', 'Running…');
  };

  const handleSubmit = async () => {
    if (isChallengeCompleted) {
      toast.info('You already completed this challenge!');
      return;
    }
    if (isLocked) {
      toast.error('No attempts remaining for this challenge.');
      return;
    }

    setIsSubmitting(true);
    // Run code in iframe first  
    previewRef.current?.run(code);
    // Small delay for iframe to render
    await new Promise((r) => setTimeout(r, 500));
    
    const doc = previewRef.current?.getDocument();
    let result;
    try {
      result = challenge.validate(doc);
    } catch (err) {
      result = { pass: false, message: `Validation error: ${err.message}` };
    }

    setIsSubmitting(false);

    if (result.pass) {
      markCompleted(id);
      setModalData({ result, attemptsLeft, hint: null });
    } else {
      consumeAttempt(id);
      const currentLeft = Math.max(0, attemptsLeft - 1);
      const hint = challenge.hints?.[hintIdx] ?? null;
      if (hintIdx < (challenge.hints?.length ?? 0) - 1) setHintIdx((i) => i + 1);
      setModalData({ result, attemptsLeft: currentLeft, hint, isLocked: currentLeft === 0 });
    }
  };

  const handleRetry = () => {
    setModalData(null);
  };

  const handleRefill = () => {
    const res = refillAttempts(id);
    if (res.success) {
      setModalData(null);
      toast.success('Attempts refilled! -10 points deducted.', 'Refilled');
    } else {
      toast.error(res.error, 'Cannot Refill');
    }
  };

  const getNextChallengeId = () => {
    const idx = challenges.findIndex((c) => c.id === id);
    return challenges[idx + 1]?.id ?? null;
  };

  const handleNext = () => {
    setModalData(null);
    const nextId = getNextChallengeId();
    if (nextId) {
      navigate(`/practice/${nextId}`);
    } else {
      navigate('/challenges');
    }
  };

  const CATEGORY_COLORS = { HTML: 'var(--accent-html)', CSS: '#4f7af5', JS: '#d4b800' };

  return (
    <div className="practice-page">
      {/* Top Bar */}
      <div className="practice-topbar">
        <Link to="/challenges" className="back-btn">
          <ChevronLeft size={18} /> Challenges
        </Link>
        <div className="topbar-center">
          <span className={`tag tag-${challenge.category.toLowerCase()}`}>{challenge.category}</span>
          <span className={`tag tag-${challenge.difficulty.toLowerCase()}`}>{challenge.difficulty}</span>
          <h1 className="practice-title">{challenge.title}</h1>
        </div>
        <div className="topbar-right">
          <RetryIndicator attemptsLeft={isChallengeCompleted ? 5 : attemptsLeft} max={5} />
          {isChallengeCompleted && <span className="completed-badge">✓ Completed</span>}
        </div>
      </div>

      {/* Main Layout */}
      <div className="practice-layout">
        {/* Left: Instructions */}
        <div className={`instructions-panel ${showInstructions ? 'panel-open' : 'panel-closed'}`}>
          <div className="instructions-header">
            <button
              className="panel-toggle-btn"
              onClick={() => setShowInstructions(!showInstructions)}
            >
              {showInstructions ? <EyeOff size={14} /> : <Eye size={14} />}
              {showInstructions ? 'Hide' : 'Show'}
            </button>
            <BookOpen size={16} className="panel-icon" />
            <span className="panel-label">Instructions</span>
          </div>

          {showInstructions && (
            <div className="instructions-body">
              <div className="instructions-text">
                {challenge.description.split('\n').map((line, i) => {
                  if (line.startsWith('-')) return <li key={i}>{line.slice(1).replace(/`/g, '').trim()}</li>;
                  if (line.trim() === '') return null;
                  return <p key={i}>{line.replace(/`/g, '')}</p>;
                })}
              </div>

              {/* Hints */}
              {challenge.hints?.length > 0 && (
                <div className="hints-section">
                  <button
                    className="hints-toggle-btn"
                    onClick={() => setShowHints(!showHints)}
                  >
                    <Lightbulb size={15} />
                    {showHints ? 'Hide Hints' : `Show Hint (${hintIdx + 1}/${challenge.hints.length})`}
                  </button>
                  {showHints && (
                    <div className="hint-box">
                      <p className="hint-box-text">{challenge.hints[Math.min(hintIdx, challenge.hints.length - 1)]}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Center: Editor */}
        <div className="editor-section">
          <div className="editor-header-bar">
            <span className="editor-section-label">Editor</span>
            <div className="editor-actions">
              <Button variant="ghost" size="sm" icon={Play} onClick={handleRun}>
                Run
              </Button>
              <Button
                variant={isChallengeCompleted ? 'success' : isLocked ? 'secondary' : 'primary'}
                size="sm"
                icon={Send}
                onClick={handleSubmit}
                loading={isSubmitting}
                disabled={isLocked || isChallengeCompleted}
              >
                {isChallengeCompleted ? 'Completed ✓' : isLocked ? 'Locked' : 'Submit'}
              </Button>
            </div>
          </div>
          <div className="editor-wrapper">
            <CodeEditor
              code={code}
              onChange={setCode}
              category={challenge.category}
              readOnly={isLocked && !isChallengeCompleted}
            />
          </div>
        </div>

        {/* Right: Preview */}
        <div className="preview-section">
          <div className="preview-header-bar">
            <span className="editor-section-label">Preview</span>
          </div>
          <div className="preview-wrapper">
            <PreviewPanel ref={previewRef} code={code} />
          </div>
        </div>
      </div>

      {/* Result Modal */}
      {modalData && (
        <ResultModal
          result={modalData.result}
          attemptsLeft={modalData.attemptsLeft}
          hint={modalData.hint}
          isLocked={modalData.isLocked}
          userScore={currentUser?.score ?? 0}
          onRetry={handleRetry}
          onRefill={handleRefill}
          onNext={handleNext}
          onClose={() => setModalData(null)}
        />
      )}
    </div>
  );
}
