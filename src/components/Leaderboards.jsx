import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react';

export default function Leaderboards() {
  const { db } = useApp();
  const [boardType, setBoardType] = useState('friends'); // friends, groups, monthly

  // Construct global leaderboard sorting by XP
  const leaderboardList = [
    { username: db.user.username, fullName: db.user.fullName, avatar: db.user.avatar, streak: db.user.streak, score: db.user.consistencyScore, xp: db.user.xp, level: db.user.level, isUser: true },
    ...db.friends.map(f => ({
      username: f.username,
      fullName: f.fullName,
      avatar: f.avatar,
      streak: f.streak,
      score: f.consistencyScore,
      xp: f.xp,
      level: f.level,
      isUser: false
    }))
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div>
      <div className="view-header">
        <div className="view-title-container">
          <p>Global Standings</p>
          <h1>Standings Leaderboard</h1>
        </div>
      </div>

      {/* Leaderboard Select Buttons */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
        {['friends', 'groups', 'monthly'].map((type) => (
          <button
            key={type}
            className={`btn ${boardType === type ? 'btn-primary' : 'btn-secondary'}`}
            style={{ textTransform: 'capitalize', borderRadius: 'var(--radius-full)', padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
            onClick={() => setBoardType(type)}
          >
            {type} Leaderboard
          </button>
        ))}
      </div>

      {/* Ranks Cards */}
      <div className="glass-card">
        
        {/* Render Friends Leaderboard */}
        {boardType === 'friends' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Friend Rankings</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Updated live</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {leaderboardList.map((player, idx) => {
                let medalColor = 'var(--text-muted)';
                let isMedal = false;
                if (idx === 0) { medalColor = '#ffd700'; isMedal = true; } // Gold
                if (idx === 1) { medalColor = '#c0c0c0'; isMedal = true; } // Silver
                if (idx === 2) { medalColor = '#cd7f32'; isMedal = true; } // Bronze

                return (
                  <div key={player.username} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.9rem 1.25rem',
                    border: player.isUser ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                    background: player.isUser ? 'var(--primary-glow)' : 'rgba(255, 255, 255, 0.01)',
                    borderRadius: 'var(--radius-md)',
                    transition: 'var(--transition)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      {/* Rank / Medal */}
                      <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: isMedal ? medalColor : 'var(--border)',
                        color: isMedal ? 'black' : 'var(--text)',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.85rem'
                      }}>
                        {idx + 1}
                      </div>

                      <img src={player.avatar} alt={player.fullName} style={{ width: '38px', height: '38px', borderRadius: '50%', objectFit: 'cover' }} />

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{player.fullName}</span>
                          {player.isUser && (
                            <span style={{ fontSize: '0.65rem', background: 'var(--primary)', color: '#fff', padding: '1px 4px', borderRadius: '3px', fontWeight: 700 }}>YOU</span>
                          )}
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>@{player.username}</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#ff4500', fontWeight: 700, fontSize: '0.9rem' }}>
                          <Icons.Flame size={14} /> {player.streak}d
                        </span>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Streak</span>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ color: 'var(--info)', fontWeight: 700, fontSize: '0.9rem' }}>
                          {player.score}%
                        </span>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block' }}>Consistency</span>
                      </div>
                      <div style={{ textAlign: 'right', minWidth: '70px' }}>
                        <span style={{ color: 'var(--text)', fontWeight: 800, fontSize: '0.95rem' }}>
                          {player.xp} XP
                        </span>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block' }}>Total</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Render Group Leaderboard */}
        {boardType === 'groups' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Accountability Groups</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Sorted by active group compliance</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {db.groups.map(group => (
                <div key={group.id} style={{
                  padding: '1rem',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)'
                }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.75rem' }}>{group.name}</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {group.weeklyRankings.map((rank, rankIdx) => (
                      <div key={rankIdx} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '0.5rem 0.75rem',
                        background: 'rgba(255, 255, 255, 0.01)',
                        border: '1px solid var(--border)',
                        borderRadius: '6px',
                        fontSize: '0.85rem'
                      }}>
                        <span style={{ fontWeight: 600 }}>{rankIdx + 1}. @{rank.username}</span>
                        <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{rank.score}% Consistency</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Render Monthly Reset Rankings */}
        {boardType === 'monthly' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Monthly Rankings</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.2rem' }}>Competition resets every 30 days. Keeps things fair!</p>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--warning)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Icons.Clock size={14} /> 12 Days Left
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { username: "sophia_runs", fullName: "Sophia Rodriguez", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150", value: 1850, suffix: " XP" },
                { username: "emily_glows", fullName: "Emily Chen", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150", value: 1200, suffix: " XP" },
                { username: db.user.username, fullName: db.user.fullName, avatar: db.user.avatar, value: 850, suffix: " XP", isUser: true },
                { username: "stoic_coder", fullName: "Marcus Aurelius", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", value: 750, suffix: " XP" }
              ].map((player, idx) => (
                <div key={player.username} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.8rem 1.25rem',
                  border: player.isUser ? '1.5px solid var(--primary)' : '1px solid var(--border)',
                  background: player.isUser ? 'var(--primary-glow)' : 'rgba(255, 255, 255, 0.01)',
                  borderRadius: 'var(--radius-md)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontWeight: 800, fontSize: '0.9rem', width: '20px', color: 'var(--text-muted)' }}>#{idx + 1}</span>
                    <img src={player.avatar} alt={player.fullName} style={{ width: '34px', height: '34px', borderRadius: '50%', objectFit: 'cover' }} />
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{player.fullName}</span>
                  </div>
                  <span style={{ color: 'var(--warning)', fontWeight: 800, fontSize: '0.9rem' }}>{player.value}{player.suffix}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
