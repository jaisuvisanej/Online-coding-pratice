import { useAuth } from '../context/AuthContext';
import { challenges } from '../data/challenges';
import { Trophy, Medal, Star } from 'lucide-react';
import './Leaderboard.css';

// Generate mock leaderboard data combined with the real current user
const MOCK_USERS = [
  { username: 'alex_dev', avatar: '🦁', score: 140, completed: 14 },
  { username: 'codewizard', avatar: '🧙', score: 120, completed: 12 },
  { username: 'htmlpro', avatar: '🌐', score: 100, completed: 10 },
  { username: 'cssmaster', avatar: '🎨', score: 80, completed: 8 },
  { username: 'jsqueen', avatar: '⚡', score: 70, completed: 7 },
];

const RANK_ICONS = [
  <Trophy size={18} style={{ color: '#FFD700' }} />,
  <Medal size={18} style={{ color: '#C0C0C0' }} />,
  <Medal size={18} style={{ color: '#CD7F32' }} />,
];

export default function Leaderboard() {
  const { currentUser } = useAuth();

  const allUsers = [...MOCK_USERS];
  if (currentUser) {
    const exists = allUsers.find((u) => u.username === currentUser.username);
    if (!exists) {
      allUsers.push({
        username: currentUser.username,
        avatar: currentUser.avatar,
        score: currentUser.score ?? 0,
        completed: currentUser.completed?.length ?? 0,
      });
    } else {
      const idx = allUsers.findIndex((u) => u.username === currentUser.username);
      allUsers[idx].score = currentUser.score ?? 0;
      allUsers[idx].completed = currentUser.completed?.length ?? 0;
    }
  }

  allUsers.sort((a, b) => b.score - a.score || b.completed - a.completed);

  return (
    <div className="page-wrapper lb-page">
      <div className="container">
        {/* Header */}
        <div className="lb-header animate-fade-up">
          <div className="lb-title-wrap">
            <Trophy size={32} className="lb-trophy" />
            <div>
              <h1 className="lb-title">Leaderboard</h1>
              <p className="lb-subtitle">Top coders ranked by total score</p>
            </div>
          </div>
          <div className="lb-info">
            <span className="lb-info-badge"><Star size={13} /> 10 pts per challenge</span>
            <span className="lb-info-badge">{challenges.length} challenges total</span>
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="podium animate-fade-up" style={{ animationDelay: '0.1s' }}>
          {allUsers.slice(0, 3).map((u, i) => (
            <div
              key={u.username}
              className={`podium-card podium-${i + 1} ${u.username === currentUser?.username ? 'podium-you' : ''}`}
              style={{ order: i === 0 ? 2 : i === 1 ? 1 : 3 }}
            >
              <div className="podium-rank-icon">{RANK_ICONS[i]}</div>
              <div className="podium-avatar">{u.avatar}</div>
              <span className="podium-username">{u.username}</span>
              <span className="podium-score">{u.score} pts</span>
              <span className="podium-completed">{u.completed} done</span>
              {u.username === currentUser?.username && <span className="you-badge">You</span>}
            </div>
          ))}
        </div>

        {/* Full Table */}
        <div className="lb-table animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="lb-table-header">
            <span>#</span>
            <span>User</span>
            <span>Completed</span>
            <span>Score</span>
          </div>
          {allUsers.map((u, i) => (
            <div
              key={u.username}
              className={`lb-row ${u.username === currentUser?.username ? 'lb-row-you' : ''}`}
            >
              <span className={`lb-rank ${i < 3 ? `lb-rank-${i + 1}` : ''}`}>{i + 1}</span>
              <span className="lb-user">
                <span className="lb-avatar">{u.avatar}</span>
                <span className="lb-uname">{u.username}</span>
                {u.username === currentUser?.username && <span className="you-badge-sm">You</span>}
              </span>
              <span className="lb-completed">{u.completed}/{challenges.length}</span>
              <span className="lb-score">{u.score} pts</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
