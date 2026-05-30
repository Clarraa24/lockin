import React from 'react';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react';

export default function Challenges() {
  const { db, joinChallenge, incrementChallengeProgress } = useApp();

  const getProgressPercent = (current, target) => {
    return Math.min(Math.round((current / target) * 100), 100);
  };

  return (
    <div>
      <div className="view-header">
        <div className="view-title-container">
          <p>Gamified Milestones</p>
          <h1>Consistency Challenges</h1>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {db.challenges.map((chal) => {
          const isParticipant = chal.participants.includes(db.user.username);
          const percent = isParticipant ? getProgressPercent(chal.userProgress, chal.targetProgress) : 0;

          return (
            <div key={chal.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{
                    width: '45px',
                    height: '45px',
                    borderRadius: '10px',
                    background: 'var(--border)',
                    fontSize: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {chal.image}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>{chal.title}</h3>
                    <span style={{
                      fontSize: '0.7rem',
                      color: 'var(--primary)',
                      background: 'var(--primary-glow)',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '4px',
                      fontWeight: 600,
                      textTransform: 'uppercase'
                    }}>{chal.type}</span>
                  </div>
                </div>
                
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <Icons.Calendar size={12} /> {chal.daysLeft}d left
                </span>
              </div>

              {/* Description */}
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.4', marginBottom: '1.25rem', flexGrow: 1 }}>
                {chal.description}
              </p>

              {/* Progress Panel */}
              {isParticipant ? (
                <div style={{ marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.4rem' }}>
                    <span>Your Progress</span>
                    <span style={{ color: 'var(--primary)' }}>{chal.userProgress}/{chal.targetProgress} Days ({percent}%)</span>
                  </div>
                  <div style={{ background: 'var(--border)', height: '8px', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.75rem' }}>
                    <div style={{ width: `${percent}%`, height: '100%', background: 'var(--primary)', borderRadius: '4px', transition: 'width 0.4s ease' }} />
                  </div>

                  {/* Challenge opponent visual for Peer VS Peer */}
                  {chal.opponent && (
                    <div style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--border)',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.75rem'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ color: 'var(--warning)' }}>⚡</span>
                        <span style={{ fontWeight: 600 }}>@{chal.opponent.username}</span>
                      </div>
                      <span style={{ color: 'var(--warning)', fontWeight: 700 }}>{chal.opponent.progress} days completed</span>
                    </div>
                  )}

                  {/* Active leaderboard for Group Challenge */}
                  {chal.leaderboard && (
                    <div style={{
                      background: 'rgba(255, 255, 255, 0.01)',
                      border: '1px solid var(--border)',
                      padding: '0.75rem',
                      borderRadius: '8px',
                      marginBottom: '1rem'
                    }}>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>Standings:</span>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        {chal.leaderboard.map((item, id) => (
                          <div key={id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                            <span style={{ fontWeight: 600 }}>{id + 1}. @{item.username}</span>
                            <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{item.progress} days ({item.rating})</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action buttons to progress */}
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      className="btn btn-primary"
                      style={{ flexGrow: 1, padding: '0.5rem', fontSize: '0.85rem' }}
                      onClick={() => incrementChallengeProgress(chal.id)}
                      disabled={chal.userProgress >= chal.targetProgress}
                    >
                      {chal.userProgress >= chal.targetProgress ? 'Completed! 🏆' : 'Lock In Today\'s Step'}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  className="btn btn-secondary"
                  style={{ width: '100%', marginTop: 'auto', padding: '0.6rem' }}
                  onClick={() => joinChallenge(chal.id)}
                >
                  Join Challenge
                </button>
              )}

            </div>
          );
        })}
      </div>
    </div>
  );
}
