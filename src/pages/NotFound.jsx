import { Link } from 'react-router-dom';
import { Code2, ArrowLeft } from 'lucide-react';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="nf-content">
        <div className="nf-code animate-fade-up">404</div>
        <div className="nf-icon animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <Code2 size={40} />
        </div>
        <h1 className="nf-title animate-fade-up" style={{ animationDelay: '0.15s' }}>Page Not Found</h1>
        <p className="nf-desc animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Looks like this page doesn&apos;t exist. Maybe it was deleted or you mistyped the URL.
        </p>
        <Link to="/" className="nf-btn animate-fade-up" style={{ animationDelay: '0.25s' }}>
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
