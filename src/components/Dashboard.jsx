import React from 'react';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react';

export default function Dashboard({ onCreateHabitClick }) {
  const { db, toggleHabit, getDailyProgress, currentQuote } = useApp();

  const progress = getDailyProgress();
  const completedTodayCount = db.habits.filter(
    (h) => h.history && h.history[new Date().toISOString().split('T')[0]] === 'completed'
  ).length;

  const totalHabitsCount = db.habits.length;
  const remainingToday = totalHabitsCount - completedTodayCount;

  // Formatting Today's Date
  const formatDate = () => {
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  // Get Dynamic Category Icons
  const getHabitIcon = (iconName) => {
    const IconComponent = Icons[iconName] || Icons.Check;
    return <IconComponent size={20} />;
  };

  // Circular SVG Ring Configurations
  const radius = 60;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  // Level Progression Math
  const getXpProgress = () => {
    const xp = db.user.xp;
    let minXp = 0;
    let maxXp = 400;
    
    if (xp >= 3500) { minXp = 3500; maxXp = 10000; }
    else if (xp >= 2000) { minXp = 2000; maxXp = 3500; }
    else if (xp >= 1000) { minXp = 1000; maxXp = 2000; }
    else if (xp >= 400) { minXp = 400; maxXp = 1000; }

    const range = maxXp - minXp;
    const progressInLevel = xp - minXp;
    return Math.min(Math.round((progressInLevel / range) * 100), 100);
  };

  const getNextLevelXp = () => {
    const xp = db.user.xp;
    if (xp >= 3500) return "Max Level";
    if (xp >= 2000) return `${xp}/3500 XP to Elite`;
    if (xp >= 1000) return `${xp}/2000 XP to Disciplined`;
    if (xp >= 400) return `${xp}/1000 XP to Focused`;
    return `${xp}/400 XP to Consistent`;
  };

  return (
    <div>
      <div className="view-header">
        <div className="view-title-container">
          <p>{formatDate()}</p>
          <h1>Welcome back, {db.user.fullName}</h1>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={onCreateHabitClick}>
            <Icons.Plus size={18} />
            <span>Lock In Habit</span>
          </button>
        </div>
      </div>

      {/* Grid Layout of Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        
        {/* Progress Ring Card */}
        <div className="glass-card glass-card-glow" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ position: 'relative', width: '120px', height: '120px' }}>
            <svg height="120" width="120">
              <circle
                className="progress-ring-bg"
                fill="transparent"
                strokeWidth={strokeWidth}
                r={normalizedRadius}
                cx="60"
                cy="60"
              />
              <circle
                className="progress-ring-circle"
                fill="transparent"
                stroke="var(--primary)"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference + ' ' + circumference}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                r={normalizedRadius}
                cx="60"
                cy="60"
              />
            </svg>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              fontWeight: '800',
              fontSize: '1.4rem'
            }}>
              {progress}%
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.25rem', fontWeight: 700 }}>Today's Lock In</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.3' }}>
              {remainingToday === 0 
                ? "Perfect Day! You completed all scheduled habits! 💯🎉" 
                : `You have ${remainingToday} habits remaining for a perfect day.`}
            </p>
          </div>
        </div>

        {/* Gamification Level Card */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <div>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Rank Profile</span>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Level: {db.user.level}</h3>
            </div>
            <div style={{ background: 'var(--primary-glow)', padding: '0.5rem', borderRadius: '10px', color: 'var(--primary)' }}>
              <Icons.Award size={24} />
            </div>
          </div>
          <div style={{ background: 'var(--border)', height: '8px', borderRadius: '4px', overflow: 'hidden', marginBottom: '0.4rem' }}>
            <div style={{ width: `${getXpProgress()}%`, height: '100%', background: 'var(--primary)', borderRadius: '4px', transition: 'width 0.4s ease' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <span>{db.user.xp} Total XP</span>
            <span>{getNextLevelXp()}</span>
          </div>
        </div>

        {/* Streaks & Consistency */}
        <div className="glass-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', textAlign: 'center', alignItems: 'center' }}>
          <div style={{ borderRight: '1px solid var(--border)', paddingRight: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'center', color: '#ff4500', marginBottom: '0.25rem' }}>
              <Icons.Flame size={28} className="pulse" />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>{db.user.streak} days</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Current Streak</div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--info)', marginBottom: '0.25rem' }}>
              <Icons.Target size={28} />
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800 }}>{db.user.consistencyScore}%</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500 }}>Consistency Rate</div>
          </div>
        </div>

      </div>

      {/* Quote Block */}
      <div className="glass-card" style={{ padding: '1.25rem 1.75rem', marginBottom: '2.5rem', fontStyle: 'italic', borderLeft: '3px solid var(--primary)', fontSize: '0.95rem', color: 'var(--text-muted)' }}>
        "{currentQuote}"
      </div>

      {/* Today's Habits Checklist */}
      <div className="glass-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Today's Habit Lock In Checklist</h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{completedTodayCount}/{totalHabitsCount} Done</span>
        </div>

        {db.habits.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
            <Icons.PlusCircle size={40} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <p style={{ fontWeight: 500, marginBottom: '1rem' }}>No habits locked in yet.</p>
            <button className="btn btn-secondary" onClick={onCreateHabitClick}>Create First Habit</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {db.habits.map((habit) => {
              const todayStr = new Date().toISOString().split('T')[0];
              const status = habit.history ? habit.history[todayStr] : null;

              return (
                <div key={habit.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  background: 'rgba(255, 255, 255, 0.01)',
                  transition: 'var(--transition)'
                }} className="habit-list-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                      padding: '0.6rem',
                      borderRadius: '10px',
                      background: 'var(--border)',
                      color: 'var(--text)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {getHabitIcon(habit.icon)}
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 600, fontSize: '0.95rem' }}>{habit.name}</h4>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem', alignItems: 'center' }}>
                        <span style={{
                          fontSize: '0.7rem',
                          background: 'var(--border)',
                          padding: '0.1rem 0.4rem',
                          borderRadius: '4px',
                          color: 'var(--text-muted)'
                        }}>{habit.category}</span>
                        {habit.reminder && (
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                            <Icons.Bell size={10} /> {habit.reminder}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* One-tap status pills */}
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    <button
                      className={`status-pill ${status === 'completed' ? 'completed' : 'pending'}`}
                      onClick={() => toggleHabit(habit.id, 'completed')}
                    >
                      <Icons.CheckCircle2 size={13} />
                      <span>Done</span>
                    </button>

                    <button
                      className={`status-pill ${status === 'partial' ? 'partial' : 'pending'}`}
                      onClick={() => toggleHabit(habit.id, 'partial')}
                    >
                      <Icons.AlertCircle size={13} />
                      <span>Partial</span>
                    </button>

                    <button
                      className={`status-pill ${status === 'missed' ? 'missed' : 'pending'}`}
                      onClick={() => toggleHabit(habit.id, 'missed')}
                    >
                      <Icons.XCircle size={13} />
                      <span>Missed</span>
                    </button>

                    <button
                      className={`status-pill ${status === 'skipped' ? 'skipped' : 'pending'}`}
                      onClick={() => toggleHabit(habit.id, 'skipped')}
                    >
                      <Icons.CornerDownRight size={13} />
                      <span>Skip</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
