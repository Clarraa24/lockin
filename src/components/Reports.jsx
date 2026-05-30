import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react';

export default function Reports() {
  const { db } = useApp();
  const [reportRange, setReportRange] = useState('weekly'); // weekly, monthly, yearly

  const handlePrint = () => {
    window.print();
  };

  // Static reports calculations based on DB values
  const getCompletionsCount = () => {
    let completed = 0;
    db.habits.forEach(h => {
      if (h.history) {
        Object.values(h.history).forEach(s => {
          if (s === 'completed') completed++;
        });
      }
    });
    return completed;
  };

  return (
    <div>
      <div className="view-header print-hide">
        <div className="view-title-container">
          <p>Productivity Diagnostics</p>
          <h1>Diagnostic Reports</h1>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={handlePrint}>
            <Icons.DownloadCloud size={18} />
            <span>Export as PDF</span>
          </button>
        </div>
      </div>

      {/* Selector tab - print hidden */}
      <div className="print-hide" style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
        {['weekly', 'monthly', 'yearly'].map((range) => (
          <button
            key={range}
            className={`btn ${reportRange === range ? 'btn-primary' : 'btn-secondary'}`}
            style={{ textTransform: 'capitalize', borderRadius: 'var(--radius-full)', padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
            onClick={() => setReportRange(range)}
          >
            {range} Report
          </button>
        ))}
      </div>

      {/* Main Printable Area */}
      <div className="glass-card printable-area" style={{ padding: '2.5rem', border: '1px solid var(--border)' }}>
        
        {/* Printable Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '2px solid var(--border)',
          paddingBottom: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '6px',
                background: 'var(--text)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--bg)',
                fontWeight: 800,
                fontSize: '0.75rem'
              }}>
                L
              </div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>lock in</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Self-Improvement & Social Accountability Logs</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h3 style={{ textTransform: 'uppercase', fontSize: '1rem', fontWeight: 800, color: 'var(--primary)' }}>
              {reportRange} Diagnostic Summary
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Generated May 30, 2026</span>
          </div>
        </div>

        {/* User Card */}
        <div style={{
          display: 'flex',
          gap: '1.5rem',
          alignItems: 'center',
          background: 'rgba(255,255,255,0.01)',
          padding: '1.25rem',
          borderRadius: '12px',
          border: '1px solid var(--border)',
          marginBottom: '2rem'
        }}>
          <img src={db.user.avatar} alt="Avatar" style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }} />
          <div>
            <h3 style={{ fontWeight: 800, fontSize: '1.15rem' }}>{db.user.fullName}</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Username: @{db.user.username} | Friend Invite Code: {db.user.friendCode}</p>
          </div>
          <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block' }}>Account State</span>
            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>Level: {db.user.level} ({db.user.xp} XP)</span>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', marginBottom: '2.5rem' }}>
          
          <div style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '12px', textAlign: 'center' }}>
            <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Consistency Rate</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--info)' }}>{db.user.consistencyScore}%</div>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Calculated over last 30 days</p>
          </div>

          <div style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '12px', textAlign: 'center' }}>
            <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Active Streak</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ff4500' }}>{db.user.streak} Days</div>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Historical Longest: {db.user.longestStreak} days</p>
          </div>

          <div style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: '12px', textAlign: 'center' }}>
            <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Habit Completions</span>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--success)' }}>{getCompletionsCount()} Done</div>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Across {db.habits.length} locked-in habits</p>
          </div>

        </div>

        {/* Habit compliance breakdown list */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '1rem', textTransform: 'uppercase', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
            Individual Habit Compliance
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {db.habits.map(h => {
              // Compute individual habit completion rate
              const historyArray = Object.values(h.history || {});
              const totalLogged = historyArray.length;
              const completed = historyArray.filter(s => s === 'completed').length;
              const percent = totalLogged > 0 ? Math.round((completed / totalLogged) * 100) : 100;

              return (
                <div key={h.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  border: '1px solid var(--border)',
                  borderRadius: '8px'
                }}>
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '0.9rem' }}>{h.name}</h4>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Category: {h.category} | Schedule: {h.frequency}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.9rem' }}>{percent}% Compliance</span>
                    <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)' }}>{completed} completions logged</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Challenges & Social Group Standings */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="compare-container">
          
          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: '0.75rem', textTransform: 'uppercase', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
              Joined Challenges
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {db.challenges.map(c => {
                const isPart = c.participants.includes(db.user.username);
                return (
                  <div key={c.id} style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--border)', borderRadius: '6px', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span>{c.title}</span>
                    <span style={{ fontWeight: 600, color: 'var(--primary)' }}>
                      {isPart ? `${c.userProgress}/${c.targetProgress} completed` : "Not Joined"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 800, marginBottom: '0.75rem', textTransform: 'uppercase', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
              Buddies Network
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {db.friends.map(f => (
                <div key={f.id} style={{ padding: '0.5rem 0.75rem', border: '1px solid var(--border)', borderRadius: '6px', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{f.fullName} (@{f.username})</span>
                  <span style={{ fontWeight: 600, color: '#ff4500' }}>🔥 {f.streak}d Streak</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Printing specific styles to strip background elements */}
      <style>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
          }
          .sidebar, .mobile-nav, .print-hide, .toast-container, .header-actions {
            display: none !important;
          }
          .main-content {
            margin: 0 !important;
            padding: 0 !important;
          }
          .printable-area {
            background: white !important;
            color: black !important;
            border: none !important;
            box-shadow: none !important;
            padding: 0 !important;
          }
          .glass-card {
            background: transparent !important;
            border: 1px solid #ddd !important;
            box-shadow: none !important;
          }
          * {
            color: black !important;
          }
        }
      `}</style>
    </div>
  );
}
