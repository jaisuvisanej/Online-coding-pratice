import { Link } from 'react-router-dom';
import { Code2, Zap, CheckCircle, Star, ArrowRight, BookOpen, Trophy, Users } from 'lucide-react';
import './Landing.css';

const FEATURES = [
  { icon: Code2, title: 'Multi-Language Practice', desc: 'Master HTML, CSS, and JavaScript with interactive, real-world challenges.', color: '#7c3aed' },
  { icon: Zap, title: 'Instant Live Preview', desc: 'See your code run in real-time in a sandboxed preview pane — no setup needed.', color: '#06b6d4' },
  { icon: CheckCircle, title: 'Auto-Graded Challenges', desc: 'Submit your code and get immediate, detailed feedback on what passed or failed.', color: '#10b981' },
  { icon: Trophy, title: 'Earn Points & Badges', desc: 'Earn 10 points per completed challenge and climb the leaderboard.', color: '#f59e0b' },
];

const STEPS = [
  { num: '01', title: 'Create an Account', desc: 'Register in seconds with your username and email. No credit card required.' },
  { num: '02', title: 'Pick a Challenge', desc: 'Browse 15+ challenges across HTML, CSS, and JavaScript by difficulty.' },
  { num: '03', title: 'Write & Submit Code', desc: 'Use our built-in code editor and see live results. You get 5 attempts per challenge.' },
];

export default function Landing() {
  return (
    <div className="landing">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg-gradient" />
        <div className="hero-bg-grid" />
        <div className="container hero-content">
          <div className="hero-badge animate-fade-up">
            <Star size={13} />
            <span>Sharpen your web dev skills</span>
          </div>
          <h1 className="hero-title animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Practice Code.<br />
            <span className="gradient-text">Master the Web.</span>
          </h1>
          <p className="hero-subtitle animate-fade-up" style={{ animationDelay: '0.2s' }}>
            An interactive coding challenge platform where you practice HTML, CSS, and JavaScript
            in a professional editor with live preview and instant feedback.
          </p>
          <div className="hero-actions animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Link to="/register" className="btn-hero-primary">
              Start Practicing Free <ArrowRight size={18} />
            </Link>
            <Link to="/challenges" className="btn-hero-secondary">
              <BookOpen size={18} /> Browse Challenges
            </Link>
          </div>

          {/* Stats Row */}
          <div className="hero-stats animate-fade-up" style={{ animationDelay: '0.4s' }}>
            {[{ val: '15+', label: 'Challenges' }, { val: '3', label: 'Languages' }, { val: '5', label: 'Retries Each' }].map((s) => (
              <div key={s.label} className="hero-stat">
                <span className="hero-stat-val">{s.val}</span>
                <span className="hero-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Everything you need to <span className="gradient-text">level up</span></h2>
            <p className="section-subtitle">A complete learning environment built for developers.</p>
          </div>
          <div className="features-grid">
            {FEATURES.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="feature-card">
                <div className="feature-icon" style={{ background: `${color}15`, color }}>
                  <Icon size={24} />
                </div>
                <h3 className="feature-title">{title}</h3>
                <p className="feature-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How it <span className="gradient-text">works</span></h2>
            <p className="section-subtitle">Start practicing in under a minute.</p>
          </div>
          <div className="steps-grid">
            {STEPS.map(({ num, title, desc }) => (
              <div key={num} className="step-card">
                <span className="step-num">{num}</span>
                <h3 className="step-title">{title}</h3>
                <p className="step-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container cta-inner">
          <div className="cta-icon"><Code2 size={32} /></div>
          <h2 className="cta-title">Ready to write some code?</h2>
          <p className="cta-desc">Join developers who are practicing and improving every day.</p>
          <Link to="/register" className="btn-hero-primary cta-btn">
            Create Free Account <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-logo">
            <div className="logo-icon"><Code2 size={16} /></div>
            <span>Code<span style={{ color: 'var(--accent-secondary)' }}>Lab</span></span>
          </div>
          <p className="footer-copy">© 2026 BeCoderzz. Practice, Learn, Master.</p>
          <div className="footer-links">
            <Link to="/challenges">Challenges</Link>
            <Link to="/leaderboard">Leaderboard</Link>
            <Link to="/register">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
