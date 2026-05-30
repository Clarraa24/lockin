import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react';

const ICON_OPTIONS = [
  { name: "Code", label: "💻 Coding" },
  { name: "Book", label: "📚 Reading" },
  { name: "Dumbbell", label: "🏋️‍♂️ Fitness" },
  { name: "Droplets", label: "💧 Hydration" },
  { name: "Compass", label: "🧘‍♂️ Meditation" },
  { name: "PenTool", label: "✍️ Journaling" },
  { name: "Flame", label: "🔥 Routine" },
  { name: "Heart", label: "❤️ Wellness" },
  { name: "Smile", label: "😊 Mood" },
  { name: "Sparkles", label: "✨ Cleanliness" }
];

const CATEGORIES = ["All", "Health", "Mind", "Work", "Growth", "Other"];

export default function Habits({ showModal, onCloseModal }) {
  const { db, createHabit, deleteHabit } = useApp();
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("All");

  // Create Habit Form States
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Health');
  const [icon, setIcon] = useState('Dumbbell');
  const [frequency, setFrequency] = useState('Daily');
  const [reminder, setReminder] = useState('08:00');
  const [notes, setNotes] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    createHabit(name, category, icon, frequency, reminder, notes);
    
    // Reset
    setName('');
    setCategory('Health');
    setIcon('Dumbbell');
    setFrequency('Daily');
    setReminder('08:00');
    setNotes('');
    
    onCloseModal();
  };

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'Work': return 'rgba(139, 92, 246, 0.15)'; // primary glow
      case 'Mind': return 'rgba(6, 182, 212, 0.15)'; // cyan glow
      case 'Health': return 'rgba(16, 185, 129, 0.15)'; // success glow
      case 'Growth': return 'rgba(245, 158, 11, 0.15)'; // warning glow
      default: return 'rgba(255, 255, 255, 0.05)';
    }
  };

  const getCategoryTextColor = (cat) => {
    switch (cat) {
      case 'Work': return 'var(--primary)';
      case 'Mind': return 'var(--info)';
      case 'Health': return 'var(--success)';
      case 'Growth': return 'var(--warning)';
      default: return 'var(--text-muted)';
    }
  };

  const filteredHabits = activeCategoryFilter === "All"
    ? db.habits
    : db.habits.filter(h => h.category === activeCategoryFilter);

  const getIcon = (name) => {
    const IconC = Icons[name] || Icons.Check;
    return <IconC size={20} />;
  };

  return (
    <div>
      <div className="view-header">
        <div className="view-title-container">
          <p>Habits Library</p>
          <h1>Lock In Habits</h1>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={onCloseModal}>
            <Icons.Plus size={18} />
            <span>Lock In Habit</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`btn ${activeCategoryFilter === cat ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', borderRadius: 'var(--radius-full)' }}
            onClick={() => setActiveCategoryFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Habits Grid */}
      {filteredHabits.length === 0 ? (
        <div className="glass-card" style={{ padding: '4rem 2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <Icons.Bookmark size={40} style={{ opacity: 0.5, marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>No habits in this category</h3>
          <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>Lock in a habit to start building consistency.</p>
          <button className="btn btn-primary" onClick={onCloseModal}>Lock In First Habit</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {filteredHabits.map(habit => (
            <div key={habit.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{
                    padding: '0.65rem',
                    borderRadius: '12px',
                    background: getCategoryColor(habit.category),
                    color: getCategoryTextColor(habit.category),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {getIcon(habit.icon)}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{habit.name}</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{habit.frequency}</span>
                  </div>
                </div>
                
                <button className="btn-icon" style={{ color: 'var(--danger)' }} onClick={() => deleteHabit(habit.id)}>
                  <Icons.Trash2 size={16} />
                </button>
              </div>

              {habit.notes && (
                <p style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.4',
                  background: 'rgba(255, 255, 255, 0.02)',
                  padding: '0.75rem',
                  borderRadius: '8px',
                  marginBottom: '1rem',
                  flexGrow: 1
                }}>
                  {habit.notes}
                </p>
              )}

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
                borderTop: '1px solid var(--border)',
                paddingTop: '0.75rem',
                marginTop: 'auto',
                color: 'var(--text-muted)',
                fontWeight: 500
              }}>
                <span style={{
                  color: getCategoryTextColor(habit.category),
                  background: getCategoryColor(habit.category),
                  padding: '0.15rem 0.5rem',
                  borderRadius: '4px',
                  fontSize: '0.7rem'
                }}>{habit.category}</span>
                {habit.reminder && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Icons.Bell size={12} /> {habit.reminder}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Habit Creator Modal Overlay */}
      {showModal && (
        <div className="modal-overlay" onClick={onCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Lock In a New Habit</h2>
              <button className="btn-icon" onClick={onCloseModal}>
                <Icons.X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="form-group">
                <label>Habit Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Morning Meditation, Coding practice"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    className="form-control"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Health">💪 Health</option>
                    <option value="Mind">🧘‍♂️ Mind</option>
                    <option value="Work">💻 Work</option>
                    <option value="Growth">📈 Growth</option>
                    <option value="Other">✨ Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Frequency</label>
                  <select
                    className="form-control"
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                  >
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Custom">Custom</option>
                  </select>
                </div>
              </div>

              {/* Icon Selector Grid */}
              <div className="form-group">
                <label>Select Habit Icon</label>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)',
                  gap: '0.5rem',
                  background: 'rgba(255, 255, 255, 0.02)',
                  padding: '0.75rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border)'
                }}>
                  {ICON_OPTIONS.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      style={{
                        padding: '0.5rem',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        border: icon === item.name ? '2px solid var(--primary)' : '1px solid var(--border)',
                        background: icon === item.name ? 'var(--primary-glow)' : 'transparent',
                        color: icon === item.name ? 'var(--primary)' : 'var(--text-muted)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.65rem',
                        gap: '0.2rem',
                        transition: 'var(--transition)'
                      }}
                      onClick={() => setIcon(item.name)}
                    >
                      {getIcon(item.name)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>Daily Reminder Time</label>
                <input
                  type="time"
                  className="form-control"
                  value={reminder}
                  onChange={(e) => setReminder(e.target.value)}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '1.75rem' }}>
                <label>Notes / Affirmations</label>
                <textarea
                  className="form-control"
                  placeholder="Set an intention or add a custom focus reminder..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={onCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">Lock In</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
