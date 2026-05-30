import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { MOODS } from '../db/mockDb';
import * as Icons from 'lucide-react';

export default function FocusJournal() {
  const { setMoodAndJournal, addToast } = useApp();

  // Focus Timer States
  const [timerType, setTimerType] = useState('focus'); // focus (25m), short (5m), long (15m)
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  // Journal States
  const [selectedMood, setSelectedMood] = useState(null);
  const [journalInput, setJournalInput] = useState('');

  // Timer configurations
  useEffect(() => {
    let duration = 25 * 60;
    if (timerType === 'short') duration = 5 * 60;
    if (timerType === 'long') duration = 15 * 60;
    setTimeLeft(duration);
    setIsRunning(false);
  }, [timerType]);

  // Timer Countdown loop
  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      // Finished Pomodoro reward!
      addToast("⏱️ Focus Session Finished! +40 XP!", "success");
      
      let duration = 25 * 60;
      if (timerType === 'short') duration = 5 * 60;
      if (timerType === 'long') duration = 15 * 60;
      setTimeLeft(duration);
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    let duration = 25 * 60;
    if (timerType === 'short') duration = 5 * 60;
    if (timerType === 'long') duration = 15 * 60;
    setTimeLeft(duration);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m < 10 ? '0' + m : m}:${s < 10 ? '0' + s : s}`;
  };

  const handleSaveJournal = (e) => {
    e.preventDefault();
    if (!selectedMood) {
      alert("Please select a mood emoji first.");
      return;
    }
    setMoodAndJournal(selectedMood, journalInput);
    setJournalInput('');
  };

  return (
    <div>
      <div className="view-header">
        <div className="view-title-container">
          <p>Productivity & Mindfulness</p>
          <h1>Focus & Daily Journal</h1>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="compare-container">
        
        {/* Pomodoro Focus Card */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', justifyContent: 'center' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '1.5rem' }}>Pomodoro Focus Timer</h3>

          {/* Sub types */}
          <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '2rem', background: 'var(--border)', padding: '0.2rem', borderRadius: '10px' }}>
            {[
              { type: 'focus', label: "Focus (25m)" },
              { type: 'short', label: "Short Break (5m)" },
              { type: 'long', label: "Long Break (15m)" }
            ].map(item => (
              <button
                key={item.type}
                className="btn"
                style={{
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.75rem',
                  borderRadius: '8px',
                  background: timerType === item.type ? 'var(--bg)' : 'transparent',
                  color: timerType === item.type ? 'var(--text)' : 'var(--text-muted)',
                  boxShadow: timerType === item.type ? 'var(--shadow)' : 'none'
                }}
                onClick={() => setTimerType(item.type)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Large Countdown Display */}
          <div style={{
            fontSize: '4.5rem',
            fontWeight: 800,
            fontFamily: 'monospace',
            letterSpacing: '-0.02em',
            marginBottom: '2rem',
            color: 'var(--text)'
          }}>
            {formatTime(timeLeft)}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '1rem', width: '100%', maxWidth: '280px' }}>
            <button className="btn btn-primary" style={{ flexGrow: 1, padding: '0.75rem' }} onClick={toggleTimer}>
              {isRunning ? <Icons.Pause size={18} /> : <Icons.Play size={18} />}
              <span>{isRunning ? 'Pause' : 'Start'}</span>
            </button>
            <button className="btn btn-secondary" style={{ padding: '0.75rem' }} onClick={resetTimer}>
              <Icons.RotateCcw size={18} />
            </button>
          </div>
        </div>

        {/* Mood & Journaling Card */}
        <div className="glass-card">
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '1rem' }}>Mood & Reflection Log</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>Log your mental state daily to monitor consistency trends.</p>

          <form onSubmit={handleSaveJournal}>
            
            {/* Mood Emojis */}
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label>How do you feel right now?</label>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', marginTop: '0.5rem' }}>
                {MOODS.map((m) => (
                  <button
                    key={m.label}
                    type="button"
                    style={{
                      flexGrow: 1,
                      padding: '0.75rem 0.5rem',
                      borderRadius: '12px',
                      border: selectedMood === m.emoji ? '2px solid var(--primary)' : '1px solid var(--border)',
                      background: selectedMood === m.emoji ? 'var(--primary-glow)' : 'rgba(255, 255, 255, 0.01)',
                      fontSize: '1.4rem',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.25rem',
                      transition: 'var(--transition)'
                    }}
                    onClick={() => setSelectedMood(m.emoji)}
                  >
                    <span>{m.emoji}</span>
                    <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', fontWeight: 600 }}>{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Reflection Text */}
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label>Daily Journal / Reflections</label>
              <textarea
                className="form-control"
                placeholder="Write down any notes, thoughts, or wins today..."
                value={journalInput}
                onChange={(e) => setJournalInput(e.target.value)}
                style={{ minHeight: '120px' }}
              />
            </div>

            <button className="btn btn-primary" type="submit" style={{ width: '100%' }} disabled={!selectedMood}>
              <Icons.BookOpen size={16} />
              <span>Save Reflection Log</span>
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}
