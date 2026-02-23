import { useAuth } from '../context/AuthContext';
import { challenges } from '../data/challenges';
import { User, Mail, Calendar, Trophy, CheckCircle2, BookOpen } from 'lucide-react';
import './Profile.css';

const CATEGORY_EMOJI = { HTML: '🌐', CSS: '🎨', JS: '⚡' };

export default function Profile() {
  const { currentUser, isCompleted } = useAuth();

  if (!currentUser) return null;

  const completedChallenges = challenges.filter((c) => isCompleted(c.id));
  const htmlDone = completedChallenges.filter((c) => c.category === 'HTML');
  const cssDone = completedChallenges.filter((c) => c.category === 'CSS');
  const jsDone = completedChallenges.filter((c) => c.category === 'JS');

  const joined = new Date(currentUser.joinedAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <div className="page-wrapper profile-page">
      <div className="container">
        {/* Profile Card */}
        <div className="profile-card animate-fade-up">
          <div className="profile-avatar-lg">{currentUser.avatar}</div>
          <div className="profile-info">
            <h1 className="profile-username">{currentUser.username}</h1>
            <div className="profile-meta">
              <span className="profile-meta-item"><Mail size={14} />{currentUser.email}</span>
              <span className="profile-meta-item"><Calendar size={14} />Joined {joined}</span>
            </div>
          </div>
          <div className="profile-score-box">
            <span className="profile-score-val">{currentUser.score ?? 0}</span>
            <span className="profile-score-label">Total Points</span>
          </div>
        </div>

        {/* Stats */}
        <div className="profile-stats animate-fade-up" style={{ animationDelay: '0.1s' }}>
          {[
            { icon: CheckCircle2, label: 'Completed', value: completedChallenges.length, color: '#10b981' },
            { icon: BookOpen, label: 'Remaining', value: challenges.length - completedChallenges.length, color: '#7c3aed' },
            { icon: Trophy, label: 'Points', value: currentUser.score ?? 0, color: '#f59e0b' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="profile-stat-card">
              <div className="profile-stat-icon" style={{ background: `${color}15`, color }}>
                <Icon size={22} />
              </div>
              <span className="profile-stat-val">{value}</span>
              <span className="profile-stat-label">{label}</span>
            </div>
          ))}
        </div>

        {/* Completed by category */}
        <div className="profile-section animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <h2 className="section-heading">Completed Challenges</h2>
          {completedChallenges.length === 0 ? (
            <div className="empty-msg">No challenges completed yet. <a href="/challenges">Start practicing!</a></div>
          ) : (
            <div className="completed-by-category">
              {[['HTML', htmlDone], ['CSS', cssDone], ['JS', jsDone]].map(([cat, items]) => (
                items.length > 0 && (
                  <div key={cat} className="category-group">
                    <h3 className="category-group-header">
                      {CATEGORY_EMOJI[cat]}
                      <span className={`tag tag-${cat.toLowerCase()}`}>{cat}</span>
                      <span className="cat-count">{items.length} completed</span>
                    </h3>
                    <div className="completed-list">
                      {items.map((c) => (
                        <div key={c.id} className="completed-item">
                          <CheckCircle2 size={14} className="completed-check" />
                          <span className="completed-name">{c.title}</span>
                          <span className={`tag tag-${c.difficulty.toLowerCase()}`}>{c.difficulty}</span>
                          <span className="completed-pts">+10 pts</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
