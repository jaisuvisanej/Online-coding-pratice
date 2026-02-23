import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { challenges } from '../data/challenges';
import { Trophy, BookOpen, Star, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import './Dashboard.css';

const CATEGORY_EMOJI = { HTML: '🌐', CSS: '🎨', JS: '⚡' };
const CATEGORY_COLORS = { HTML: '#e34c26', CSS: '#4f7af5', JS: '#d4b800' };

export default function Dashboard() {
  const { currentUser, isCompleted, getAttemptsLeft } = useAuth();

  const totalChallenges = challenges.length;
  const completedCount = currentUser?.completed?.length ?? 0;
  const progressPct = Math.round((completedCount / totalChallenges) * 100);

  const htmlDone = challenges.filter((c) => c.category === 'HTML' && isCompleted(c.id)).length;
  const cssDone = challenges.filter((c) => c.category === 'CSS' && isCompleted(c.id)).length;
  const jsDone = challenges.filter((c) => c.category === 'JS' && isCompleted(c.id)).length;

  const recentChallenges = challenges
    .filter((c) => !isCompleted(c.id) && getAttemptsLeft(c.id) > 0)
    .slice(0, 3);

  return (
    <div className="page-wrapper dashboard-page">
      <div className="container">
        {/* Header */}
        <div className="dash-header animate-fade-up">
          <div className="dash-avatar">{currentUser?.avatar}</div>
          <div>
            <h1 className="dash-greeting">Welcome back, <span className="gradient-text">{currentUser?.username}</span> 👋</h1>
            <p className="dash-subtitle">Keep up the momentum — you&apos;ve completed {completedCount} of {totalChallenges} challenges.</p>
          </div>
          <Link to="/challenges" className="dash-cta-btn">
            Browse Challenges <ArrowRight size={16} />
          </Link>
        </div>

        {/* Stats Row */}
        <div className="stats-grid animate-fade-up" style={{ animationDelay: '0.1s' }}>
          {[
            { icon: Trophy, label: 'Total Score', value: currentUser?.score ?? 0, unit: 'pts', color: '#f59e0b' },
            { icon: CheckCircle2, label: 'Completed', value: completedCount, unit: `/ ${totalChallenges}`, color: '#10b981' },
            { icon: Star, label: 'Progress', value: progressPct, unit: '%', color: '#7c3aed' },
            { icon: Zap, label: 'Remaining', value: totalChallenges - completedCount, unit: 'left', color: '#06b6d4' },
          ].map(({ icon: Icon, label, value, unit, color }) => (
            <div key={label} className="stat-card">
              <div className="stat-icon" style={{ background: `${color}15`, color }}>
                <Icon size={22} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{value}<span className="stat-unit">{unit}</span></span>
                <span className="stat-label">{label}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="dash-content">
          {/* Progress by category */}
          <div className="progress-section animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="section-heading">Progress by Language</h2>
            {[
              { label: 'HTML', done: htmlDone, total: challenges.filter(c => c.category === 'HTML').length },
              { label: 'CSS', done: cssDone, total: challenges.filter(c => c.category === 'CSS').length },
              { label: 'JS', done: jsDone, total: challenges.filter(c => c.category === 'JS').length },
            ].map(({ label, done, total }) => {
              const pct = Math.round((done / total) * 100);
              return (
                <div key={label} className="progress-row">
                  <span className="progress-emoji">{CATEGORY_EMOJI[label]}</span>
                  <div className="progress-info">
                    <div className="progress-top">
                      <span className={`tag tag-${label.toLowerCase()}`}>{label}</span>
                      <span className="progress-frac">{done}/{total}</span>
                    </div>
                    <div className="progress-bar-track">
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${pct}%`, background: CATEGORY_COLORS[label] }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Continue Practicing */}
          <div className="continue-section animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <h2 className="section-heading">Continue Practicing</h2>
            {recentChallenges.length === 0 ? (
              <div className="all-done-msg">
                <Trophy size={32} />
                <p>🎉 All available challenges completed!</p>
              </div>
            ) : (
              <div className="continue-list">
                {recentChallenges.map((c) => (
                  <Link key={c.id} to={`/practice/${c.id}`} className="continue-card">
                    <span className="continue-emoji">{CATEGORY_EMOJI[c.category]}</span>
                    <div className="continue-info">
                      <span className="continue-title">{c.title}</span>
                      <div className="continue-tags">
                        <span className={`tag tag-${c.category.toLowerCase()}`}>{c.category}</span>
                        <span className={`tag tag-${c.difficulty.toLowerCase()}`}>{c.difficulty}</span>
                      </div>
                    </div>
                    <div className="continue-attempts">
                      <span className="attempts-badge">{getAttemptsLeft(c.id)}/5</span>
                      <ArrowRight size={16} className="continue-arrow" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
            <Link to="/challenges" className="view-all-link">
              <BookOpen size={15} /> View all challenges
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
