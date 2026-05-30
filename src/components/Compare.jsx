import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react';

export default function Compare() {
  const { db } = useApp();
  const [selectedFriendId, setSelectedFriendId] = useState(db.friends[0]?.id || '');

  const selectedFriend = db.friends.find((f) => f.id === selectedFriendId);

  // User Stats Math
  const userStats = {
    currentStreak: db.user.streak,
    longestStreak: db.user.longestStreak,
    consistencyScore: db.user.consistencyScore,
    weeklyCompletionRate: 88, // static estimation
    monthlyCompletionRate: db.user.consistencyScore,
    xpEarnedThisMonth: 850,
    perfectDays: 14,
    totalCompleted: 64
  };

  const getPercentageBar = (val, max = 100) => {
    return Math.min(Math.round((val / max) * 100), 100);
  };

  return (
    <div>
      <div className="view-header">
        <div className="view-title-container">
          <p>Peer Comparisons</p>
          <h1>Stats Comparison</h1>
        </div>
        <div className="header-actions">
          {/* Select Friend Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Compare with:</span>
            <select
              className="form-control"
              value={selectedFriendId}
              onChange={(e) => setSelectedFriendId(e.target.value)}
              style={{ width: '180px', padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
            >
              {db.friends.map((f) => (
                <option key={f.id} value={f.id}>{f.fullName}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {!selectedFriend ? (
        <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Icons.Users size={40} style={{ opacity: 0.5, marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>No buddies to compare</h3>
          <p style={{ fontSize: '0.9rem' }}>Add friends using their invite code to unlock side-by-side stats.</p>
        </div>
      ) : (
        <div>
          {/* Top Profile Faceoff Cards */}
          <div className="compare-container" style={{ marginBottom: '2rem' }}>
            {/* User Profile Card */}
            <div className="glass-card compare-profile-card">
              <img src={db.user.avatar} alt="You" className="compare-avatar" style={{ borderColor: 'var(--primary)' }} />
              <span style={{ fontSize: '0.75rem', background: 'var(--primary-glow)', color: 'var(--primary)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>You</span>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{db.user.fullName}</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>@{db.user.username}</p>
              <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>Level: {db.user.level}</div>
            </div>

            {/* Friend Profile Card */}
            <div className="glass-card compare-profile-card">
              <img src={selectedFriend.avatar} alt={selectedFriend.fullName} className="compare-avatar" style={{ borderColor: 'var(--info)' }} />
              <span style={{ fontSize: '0.75rem', background: 'var(--info-glow)', color: 'var(--info)', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Buddy</span>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{selectedFriend.fullName}</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>@{selectedFriend.username}</p>
              <div style={{ marginTop: '0.75rem', fontSize: '0.85rem', fontWeight: 700, color: 'var(--info)' }}>Level: {selectedFriend.level}</div>
            </div>
          </div>

          {/* Stats Bar Comparison Grid */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>Performance Face-off</h3>

            {[
              { label: "Current Streak (Days)", key1: userStats.currentStreak, key2: selectedFriend.streak, max: 30, color1: 'var(--primary)', color2: 'var(--info)', suffix: " days" },
              { label: "Longest Streak (Days)", key1: userStats.longestStreak, key2: selectedFriend.longestStreak, max: 60, color1: 'var(--primary)', color2: 'var(--info)', suffix: " days" },
              { label: "Consistency Rate", key1: userStats.consistencyScore, key2: selectedFriend.consistencyScore, max: 100, color1: 'var(--primary)', color2: 'var(--info)', suffix: "%" },
              { label: "Weekly Completion Rate", key1: userStats.weeklyCompletionRate, key2: selectedFriend.weeklyCompletionRate, max: 100, color1: 'var(--primary)', color2: 'var(--info)', suffix: "%" },
              { label: "Monthly Completion Rate", key1: userStats.monthlyCompletionRate, key2: selectedFriend.monthlyCompletionRate, max: 100, color1: 'var(--primary)', color2: 'var(--info)', suffix: "%" },
              { label: "XP Earned This Month", key1: userStats.xpEarnedThisMonth, key2: selectedFriend.xpEarnedThisMonth, max: 2000, color1: 'var(--primary)', color2: 'var(--info)', suffix: " XP" },
              { label: "Perfect Days Count", key1: userStats.perfectDays, key2: selectedFriend.perfectDays, max: 30, color1: 'var(--primary)', color2: 'var(--info)', suffix: " days" },
              { label: "Total Habits Completed", key1: userStats.totalCompleted, key2: selectedFriend.totalCompleted, max: 150, color1: 'var(--primary)', color2: 'var(--info)', suffix: " habits" }
            ].map((stat, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{stat.label}</span>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem' }}>
                    <span style={{ color: stat.color1, fontWeight: 700 }}>You: {stat.key1}{stat.suffix}</span>
                    <span style={{ color: 'var(--text-muted)' }}>vs</span>
                    <span style={{ color: stat.color2, fontWeight: 700 }}>Buddy: {stat.key2}{stat.suffix}</span>
                  </div>
                </div>

                {/* Multi-Bar Container */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  background: 'rgba(255, 255, 255, 0.01)',
                  padding: '0.4rem',
                  borderRadius: '8px',
                  border: '1px solid var(--border)'
                }}>
                  {/* User Bar */}
                  <div style={{ height: '8px', background: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${getPercentageBar(stat.key1, stat.max)}%`,
                      height: '100%',
                      background: `linear-gradient(90deg, ${stat.color1} 0%, rgba(255,255,255,0.4) 100%)`,
                      borderRadius: '4px',
                      transition: 'width 0.5s ease-out'
                    }} />
                  </div>
                  {/* Friend Bar */}
                  <div style={{ height: '8px', background: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${getPercentageBar(stat.key2, stat.max)}%`,
                      height: '100%',
                      background: `linear-gradient(90deg, ${stat.color2} 0%, rgba(255,255,255,0.4) 100%)`,
                      borderRadius: '4px',
                      transition: 'width 0.5s ease-out'
                    }} />
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      )}
    </div>
  );
}
