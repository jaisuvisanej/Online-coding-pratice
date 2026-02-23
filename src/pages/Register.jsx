import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ui/Toast';
import { User, Mail, Lock, Eye, EyeOff, Code2, CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import './Auth.css';

const AVATARS = ['🧑‍💻', '👩‍💻', '🦸', '🧙', '🤖', '🦊', '🐱', '🦁', '🐸', '🐧'];

export default function Register() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '', avatar: AVATARS[0] });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.username.trim()) errs.username = 'Username is required.';
    else if (form.username.length < 3) errs.username = 'Username must be at least 3 characters.';
    else if (!/^[a-zA-Z0-9_]+$/.test(form.username)) errs.username = 'Username: letters, numbers, underscores only.';
    if (!form.email.trim()) errs.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address.';
    if (!form.password) errs.password = 'Password is required.';
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters.';
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match.';
    return errs;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    setLoading(true);
    // Simulate slight network delay for UX
    await new Promise((r) => setTimeout(r, 600));
    const result = register({ username: form.username, email: form.email, password: form.password, avatar: form.avatar });
    setLoading(false);
    if (result.success) {
      toast.success('Welcome to CodeLab! 🎉', 'Account Created');
      navigate('/dashboard');
    } else {
      toast.error(result.error, 'Registration Failed');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-brand">
          <div className="logo-icon"><Code2 size={22} /></div>
          <span className="auth-brand-name">Code<span>Lab</span></span>
        </div>
        <div className="auth-left-content">
          <h2 className="auth-left-title">Start your coding journey today.</h2>
          <p className="auth-left-subtitle">Practice HTML, CSS, and JavaScript with guided challenges and instant feedback.</p>
          {['15+ interactive challenges', '5 attempts per challenge', 'Live preview engine', 'Track your progress'].map((item) => (
            <div key={item} className="auth-feature">
              <CheckCircle size={16} className="auth-feature-icon" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-card-header">
            <h1 className="auth-title">Create your account</h1>
            <p className="auth-subtitle">Already have one? <Link to="/login" className="auth-link">Sign in</Link></p>
          </div>

          {/* Avatar selector */}
          <div className="avatar-section">
            <p className="avatar-label">Choose your avatar</p>
            <div className="avatar-grid">
              {AVATARS.map((av) => (
                <button
                  key={av}
                  type="button"
                  className={`avatar-opt ${form.avatar === av ? 'avatar-opt-selected' : ''}`}
                  onClick={() => setForm((p) => ({ ...p, avatar: av }))}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            {/* Username */}
            <div className="form-group">
              <label className="form-label" htmlFor="username">Username</label>
              <div className="input-wrap">
                <User size={16} className="input-icon" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  className={`form-input input-with-icon ${errors.username ? 'input-error' : ''}`}
                  placeholder="your_username"
                  value={form.username}
                  onChange={handleChange}
                  autoComplete="username"
                />
              </div>
              {errors.username && <p className="form-error">{errors.username}</p>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <div className="input-wrap">
                <Mail size={16} className="input-icon" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form-input input-with-icon ${errors.email ? 'input-error' : ''}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>

            {/* Password */}
            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <div className="input-wrap">
                <Lock size={16} className="input-icon" />
                <input
                  id="password"
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  className={`form-input input-with-icon input-with-toggle ${errors.password ? 'input-error' : ''}`}
                  placeholder="Min 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
                <button type="button" className="input-toggle" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="form-error">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label className="form-label" htmlFor="confirm">Confirm Password</label>
              <div className="input-wrap">
                <Lock size={16} className="input-icon" />
                <input
                  id="confirm"
                  name="confirm"
                  type={showPass ? 'text' : 'password'}
                  className={`form-input input-with-icon ${errors.confirm ? 'input-error' : ''}`}
                  placeholder="Repeat your password"
                  value={form.confirm}
                  onChange={handleChange}
                  autoComplete="new-password"
                />
              </div>
              {errors.confirm && <p className="form-error">{errors.confirm}</p>}
            </div>

            <Button type="submit" variant="primary" fullWidth loading={loading} size="lg">
              Create Account
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
