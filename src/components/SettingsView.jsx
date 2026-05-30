import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react';

const AVATAR_OPTIONS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150"
];

export default function SettingsView({ onLogOut }) {
  const { db, updateProfile, addToast } = useApp();

  const [fullName, setFullName] = useState(db.user.fullName);
  const [username, setUsername] = useState(db.user.username);
  const [avatar, setAvatar] = useState(db.user.avatar);
  const [theme, setTheme] = useState(db.user.theme || 'dark');
  const [notifications, setNotifications] = useState(db.user.notifications);

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !username.trim()) return;
    updateProfile({ fullName, username, avatar });
  };

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    updateProfile({ theme: newTheme });
    addToast(`Switched to ${newTheme} mode!`, "success");
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(db, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${db.user.username}_lockin_backup.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addToast("Backup database JSON exported!", "success");
  };

  return (
    <div>
      <div className="view-header">
        <div className="view-title-container">
          <p>Configurations</p>
          <h1>Profile & App Settings</h1>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '1.5rem' }} className="compare-container">
        
        {/* Left Side: Profile and App Settings Forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Profile Form */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.25rem' }}>Edit lock in Profile</h3>
            <form onSubmit={handleProfileSave}>
              
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '1.25rem' }}>
                <img src={avatar} alt="Profile" style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--border)' }} />
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Select Avatar</label>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {AVATAR_OPTIONS.map((url, i) => (
                      <img
                        key={i}
                        src={url}
                        alt="avatar option"
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          cursor: 'pointer',
                          border: avatar === url ? '2px solid var(--primary)' : '1px solid var(--border)',
                          objectFit: 'cover'
                        }}
                        onClick={() => setAvatar(url)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    className="form-control"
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
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button className="btn btn-primary" type="submit" style={{ marginTop: '0.5rem' }}>Save Changes</button>
            </form>
          </div>

          {/* Preferences Card */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.25rem' }}>Preferences</h3>
            
            {/* Theme selector */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Appearance Theme</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Choose between light and dark modes.</p>
              </div>

              <div className="theme-switch">
                <button
                  className={`theme-switch-btn ${theme === 'light' ? 'active' : ''}`}
                  onClick={() => handleThemeChange('light')}
                >
                  Light
                </button>
                <button
                  className={`theme-switch-btn ${theme === 'dark' ? 'active' : ''}`}
                  onClick={() => handleThemeChange('dark')}
                >
                  Dark
                </button>
              </div>
            </div>

            {/* Notification Checkbox */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Smart Push Reminders</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Get notified before your lock in times expire.</p>
              </div>
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => {
                  setNotifications(e.target.checked);
                  updateProfile({ notifications: e.target.checked });
                  addToast("Notifications preferences updated!", "success");
                }}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
            </div>
          </div>

          {/* Data Management Card */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' }}>Account Database Sync</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>Export your habits, streaks, levels, and friend codes locally.</p>
            
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-secondary" onClick={handleExportData} style={{ display: 'flex', gap: '0.5rem' }}>
                <Icons.DownloadCloud size={16} />
                <span>Export Local JSON</span>
              </button>
              <button className="btn btn-secondary" style={{ color: 'var(--danger)', borderColor: 'var(--border)' }} onClick={onLogOut}>
                <Icons.LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

        </div>

        {/* Right Side: Unlocked Achievements Badger */}
        <div className="glass-card" style={{ height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
            Achievement Badges Unlocked
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            {db.badges.map((badge) => (
              <div
                key={badge.id}
                style={{
                  padding: '1rem 0.5rem',
                  borderRadius: '12px',
                  border: badge.unlocked ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                  background: badge.unlocked ? 'var(--primary-glow)' : 'rgba(255, 255, 255, 0.01)',
                  textAlign: 'center',
                  opacity: badge.unlocked ? 1 : 0.45,
                  transition: 'var(--transition)'
                }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{badge.icon}</div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.2rem' }}>{badge.name}</h4>
                <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', lineHeight: '1.3' }}>{badge.description}</p>
                {badge.unlockedDate && (
                  <span style={{ fontSize: '0.6rem', color: 'var(--primary)', fontWeight: 600, display: 'block', marginTop: '0.4rem' }}>
                    Unlocked {badge.unlockedDate.split('-')[2]}/{badge.unlockedDate.split('-')[1]}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
