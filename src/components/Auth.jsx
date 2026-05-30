import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react';

const AVATAR_OPTIONS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150", // default user
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
];

export default function Auth({ onAuthSuccess }) {
  const { signup, login } = useApp();
  const [isLoginView, setIsLoginView] = useState(true);
  
  // Forms
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [avatar, setAvatar] = useState(AVATAR_OPTIONS[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoginView) {
      const success = login(email, password);
      if (success) onAuthSuccess();
    } else {
      if (!username || !fullName || !email) return;
      signup(username, fullName, email);
      onAuthSuccess();
    }
  };

  const selectAvatar = (url) => {
    setAvatar(url);
  };

  const handleOAuth = (provider) => {
    const defaultName = provider === 'Google' ? 'Google locked_in' : 'Apple locked_in';
    const defaultUser = provider === 'Google' ? 'google_locks_in' : 'apple_locks_in';
    signup(defaultUser, defaultName, `${defaultUser}@lockin.app`);
    onAuthSuccess();
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'radial-gradient(circle at top, #181824 0%, #09090b 100%)',
      padding: '1.5rem'
    }}>
      <div className="glass-card glass-card-glow" style={{ width: '100%', maxWidth: '440px', padding: '2.5rem' }}>
        
        {/* Logo */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: 'var(--text)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--bg)',
            fontWeight: 800,
            boxShadow: '0 0 15px rgba(255, 255, 255, 0.4)'
          }}>
            L
          </div>
          <span style={{ fontWeight: 800, fontSize: '1.75rem', letterSpacing: '-0.04em' }}>lock in</span>
        </div>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem', textAlign: 'center' }}>
          {isLoginView ? 'Welcome Back' : 'Create Your Account'}
        </h2>

        {/* OAuth Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <button className="btn btn-secondary" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '0.75rem' }} onClick={() => handleOAuth('Google')}>
            <svg style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24">
              <path fill="currentColor" d="M12.24 10.285V13.4h6.887c-.648 2.41-2.519 4.13-5.136 4.13A5.71 5.71 0 0 1 8.2 11.83a5.71 5.71 0 0 1 5.79-5.704c2.5 0 4.196 1.485 4.196 1.485l2.435-2.435S18.237 3 14 3a8.8 8.8 0 0 0-8.8 8.8A8.8 8.8 0 0 0 14 20.6c5.2 0 8.7-3.6 8.7-8.8 0-.585-.06-1.515-.46-1.515H12.24z"/>
            </svg>
            <span>Continue with Google</span>
          </button>
          
          <button className="btn btn-secondary" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '0.75rem' }} onClick={() => handleOAuth('Apple')}>
            <svg style={{ width: '18px', height: '18px' }} viewBox="0 0 24 24">
              <path fill="currentColor" d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.84-.98 2.94.1.08.34.09.52.09.84-.04 1.76-.5 2.29-1.42z"/>
            </svg>
            <span>Continue with Apple</span>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ height: '1px', background: 'var(--border)', flexGrow: 1 }} />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>or email</span>
          <div style={{ height: '1px', background: 'var(--border)', flexGrow: 1 }} />
        </div>

        {/* Email Form */}
        <form onSubmit={handleSubmit}>
          
          {!isLoginView && (
            <>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Username</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. user_locks_in"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              {/* Avatar Selector */}
              <div className="form-group">
                <label>Select Profile Picture</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem', marginBottom: '0.75rem' }}>
                  {AVATAR_OPTIONS.map((url, i) => (
                    <img
                      key={i}
                      src={url}
                      alt="avatar option"
                      style={{
                        width: '45px',
                        height: '45px',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        border: avatar === url ? '2.5px solid var(--primary)' : '1.5px solid var(--border)',
                        boxShadow: avatar === url ? 'var(--shadow-glow)' : 'none',
                        transition: 'var(--transition)',
                        objectFit: 'cover'
                      }}
                      onClick={() => selectAvatar(url)}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.75rem' }}>
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary" type="submit" style={{ width: '100%', padding: '0.85rem' }}>
            <span>{isLoginView ? 'Lock In' : 'Sign Up'}</span>
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>
            {isLoginView ? "New to lock in? " : "Already have an account? "}
          </span>
          <span
            style={{ fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}
            onClick={() => setIsLoginView(!isLoginView)}
          >
            {isLoginView ? 'Create account' : 'Sign In'}
          </span>
        </div>

      </div>
    </div>
  );
}
