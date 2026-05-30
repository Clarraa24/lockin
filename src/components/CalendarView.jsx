import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react';

export default function CalendarView() {
  const { db } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Dual View System states
  const [viewMode, setViewMode] = useState('list'); // list (default) or grid
  const [dateRange, setDateRange] = useState('7days'); // 7days, 14days, 30days, month, custom
  const [gridOffset, setGridOffset] = useState(0); // number of periods shifted back
  const [gridSearch, setGridSearch] = useState('');
  const [gridFilter, setGridFilter] = useState('all'); // all, completed, missed, partial, or specific habitId
  const [activePopupCell, setActivePopupCell] = useState(null); // { habit, date, status }

  const [customStart, setCustomStart] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 6);
    return d.toISOString().split('T')[0];
  });
  const [customEnd, setCustomEnd] = useState(() => new Date().toISOString().split('T')[0]);

  // Generate dates for the current calendar grid (May 2026)
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const currentYear = 2026;
  const currentMonth = 4; // May (0-indexed)
  const totalDays = getDaysInMonth(currentYear, currentMonth);

  // Math to get offset days (May 1 2026 is Friday -> 5 offset days)
  const startOffset = new Date(currentYear, currentMonth, 1).getDay();

  const daysArray = [];
  for (let i = 0; i < startOffset; i++) {
    daysArray.push(null);
  }
  for (let i = 1; i <= totalDays; i++) {
    daysArray.push(i);
  }

  // Get date string helper
  const getDateString = (dayNum) => {
    if (!dayNum) return null;
    const formattedDay = dayNum < 10 ? `0${dayNum}` : dayNum;
    return `${currentYear}-05-${formattedDay}`;
  };

  // Compute status for a specific date
  const getDateStatus = (dateStr) => {
    if (!dateStr || db.habits.length === 0) return 'none';
    
    let completed = 0;
    let partial = 0;
    let missed = 0;
    let skipped = 0;
    
    db.habits.forEach(h => {
      const status = h.history ? h.history[dateStr] : null;
      if (status === 'completed') completed++;
      else if (status === 'partial') partial++;
      else if (status === 'missed') missed++;
      else if (status === 'skipped') skipped++;
    });

    const totalActive = completed + partial + missed;
    if (totalActive === 0 && skipped === 0) return 'none';
    
    // Perfect day = all habits completed!
    if (completed === db.habits.length) return 'perfect';
    if (completed > 0 && missed === 0 && partial === 0) return 'completed';
    if (completed > 0 || partial > 0) return 'partial';
    if (missed > 0) return 'missed';
    return 'skipped';
  };

  // HEATMAP GENERATOR (Last 180 Days)
  const renderHeatmap = () => {
    const cells = [];
    const today = new Date();
    
    // Generate 182 days (26 weeks)
    for (let i = 181; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      
      // Calculate level (0-4) based on completions
      let completedCount = 0;
      db.habits.forEach(h => {
        if (h.history && h.history[dateStr] === 'completed') completedCount++;
      });
      
      let level = 0;
      if (completedCount >= 4) level = 4;
      else if (completedCount >= 3) level = 3;
      else if (completedCount >= 2) level = 2;
      else if (completedCount >= 1) level = 1;

      cells.push({ date: dateStr, level });
    }

    return (
      <div className="heatmap-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
          <span>6-Month Consistency Grid</span>
          <span>Shading indicates completion density</span>
        </div>
        <div className="heatmap-grid" style={{ gridTemplateColumns: 'repeat(26, 1fr)', gap: '4px' }}>
          {cells.map((cell, idx) => (
            <div
              key={idx}
              className={`heatmap-cell level-${cell.level}`}
              title={`${cell.date}: ${cell.level} habits completed`}
              onClick={() => setSelectedDate(cell.date)}
              style={{
                border: selectedDate === cell.date ? '1.5px solid var(--accent)' : 'none'
              }}
            />
          ))}
        </div>
      </div>
    );
  };

  const getCellClass = (status) => {
    switch (status) {
      case 'perfect': return 'border: 2px solid var(--accent); background-color: var(--success);';
      case 'completed': return 'background-color: var(--success-glow); color: var(--success); border: 1px solid rgba(16, 185, 129, 0.2);';
      case 'partial': return 'background-color: var(--warning-glow); color: var(--warning); border: 1px solid rgba(245, 158, 11, 0.2);';
      case 'missed': return 'background-color: var(--danger-glow); color: var(--danger); border: 1px solid rgba(239, 68, 68, 0.2);';
      case 'skipped': return 'background-color: rgba(255,255,255,0.03); color: var(--text-muted); border: 1px solid var(--border);';
      default: return 'color: var(--text-muted); border: 1px solid transparent;';
    }
  };

  // Get active habits for selected date breakdown
  const getSelectedDateHabits = () => {
    return db.habits.map(h => {
      const status = h.history ? h.history[selectedDate] : null;
      return {
        name: h.name,
        category: h.category,
        icon: h.icon,
        status: status || 'pending'
      };
    });
  };

  // ================= GRID VIEW LOGIC FUNCTIONS =================
  const getGridPeriod = () => {
    let dates = [];
    const today = new Date();
    
    if (dateRange === '7days') {
      const periodSize = 7;
      const daysShift = gridOffset * periodSize;
      for (let i = periodSize - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(today.getDate() - i - daysShift);
        dates.push(d.toISOString().split('T')[0]);
      }
    } else if (dateRange === '14days') {
      const periodSize = 14;
      const daysShift = gridOffset * periodSize;
      for (let i = periodSize - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(today.getDate() - i - daysShift);
        dates.push(d.toISOString().split('T')[0]);
      }
    } else if (dateRange === '30days') {
      const periodSize = 30;
      const daysShift = gridOffset * periodSize;
      for (let i = periodSize - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(today.getDate() - i - daysShift);
        dates.push(d.toISOString().split('T')[0]);
      }
    } else if (dateRange === 'month') {
      const targetMonthDate = new Date();
      targetMonthDate.setMonth(today.getMonth() - gridOffset);
      const year = targetMonthDate.getFullYear();
      const month = targetMonthDate.getMonth();
      const numDays = new Date(year, month + 1, 0).getDate();
      for (let i = 1; i <= numDays; i++) {
        const formattedDay = i < 10 ? `0${i}` : i;
        const formattedMonth = (month + 1) < 10 ? `0${month + 1}` : month + 1;
        dates.push(`${year}-${formattedMonth}-${formattedDay}`);
      }
    } else if (dateRange === 'custom') {
      const start = new Date(customStart);
      const end = new Date(customEnd);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      const shiftDays = gridOffset * diffDays;
      const shiftedStart = new Date(start);
      shiftedStart.setDate(start.getDate() - shiftDays);
      for (let i = 0; i < diffDays; i++) {
        const d = new Date(shiftedStart);
        d.setDate(shiftedStart.getDate() + i);
        dates.push(d.toISOString().split('T')[0]);
      }
    }
    return dates;
  };

  const activeDates = getGridPeriod();

  // Filter & Search rows (habits) in the grid
  const visibleHabits = db.habits.filter(h => {
    const matchesSearch = h.name.toLowerCase().includes(gridSearch.toLowerCase());
    if (!matchesSearch) return false;
    
    if (gridFilter === 'all') return true;
    if (gridFilter === 'completed') {
      return activeDates.some(d => h.history && h.history[d] === 'completed');
    }
    if (gridFilter === 'missed') {
      return activeDates.some(d => h.history && h.history[d] === 'missed');
    }
    if (gridFilter === 'partial') {
      return activeDates.some(d => h.history && h.history[d] === 'partial');
    }
    return h.id === gridFilter;
  });

  // Overview stats calculation for active grid viewport
  const getGridMetrics = () => {
    let totalCells = 0;
    let complianceSum = 0;
    visibleHabits.forEach(h => {
      activeDates.forEach(d => {
        totalCells++;
        const status = h.history ? h.history[d] : null;
        if (status === 'completed') complianceSum += 1;
        else if (status === 'partial') complianceSum += 0.5;
      });
    });

    let perfectDaysCount = 0;
    activeDates.forEach(dateStr => {
      let completedCount = 0;
      db.habits.forEach(h => {
        if (h.history && h.history[dateStr] === 'completed') completedCount++;
      });
      if (completedCount === db.habits.length && db.habits.length > 0) {
        perfectDaysCount++;
      }
    });

    const completionRate = totalCells > 0 ? Math.round((complianceSum / totalCells) * 100) : 0;

    return {
      completionRate,
      perfectDaysCount,
      currentStreak: db.user.streak,
      longestStreak: db.user.longestStreak
    };
  };

  const metrics = getGridMetrics();

  const getFormatDateLabel = (dateStr) => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    const dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
    return dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
  };

  const getCellIndicatorColor = (status) => {
    if (status === 'completed') return 'var(--success)';
    if (status === 'partial') return 'var(--warning)';
    if (status === 'missed') return 'var(--danger)';
    if (status === 'skipped') return 'var(--text-muted)';
    return 'transparent';
  };

  const getCellStatusText = (status) => {
    if (status === 'completed') return 'Completed ✅';
    if (status === 'partial') return 'Partially Completed 🟡';
    if (status === 'missed') return 'Missed ❌';
    if (status === 'skipped') return 'Skipped ⏭️';
    return 'No Record / Pending ⚪';
  };

  return (
    <div>
      <div className="view-header">
        <div className="view-title-container">
          <p>Calendar Logs</p>
          <h1>History Logs & Heatmap</h1>
        </div>
        
        {/* Toggle segmented actions button */}
        <div className="header-actions">
          <div className="theme-switch" style={{ background: 'var(--border)', padding: '0.25rem', borderRadius: 'var(--radius-md)', display: 'flex' }}>
            <button
              type="button"
              className={`theme-switch-btn ${viewMode === 'list' ? 'active' : ''}`}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                background: viewMode === 'list' ? 'var(--bg)' : 'transparent',
                color: viewMode === 'list' ? 'var(--text)' : 'var(--text-muted)',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.85rem',
                transition: 'var(--transition)'
              }}
              onClick={() => setViewMode('list')}
            >
              List View
            </button>
            <button
              type="button"
              className={`theme-switch-btn ${viewMode === 'grid' ? 'active' : ''}`}
              style={{
                padding: '0.4rem 0.8rem',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                background: viewMode === 'grid' ? 'var(--bg)' : 'transparent',
                color: viewMode === 'grid' ? 'var(--text)' : 'var(--text-muted)',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.85rem',
                transition: 'var(--transition)'
              }}
              onClick={() => setViewMode('grid')}
            >
              Grid View
            </button>
          </div>
        </div>
      </div>

      {/* ==================== LIST VIEW (ORIGINAL LAYOUT) ==================== */}
      {viewMode === 'list' && (
        <>
          {/* Heatmap Card */}
          <div className="glass-card" style={{ marginBottom: '2rem' }}>
            {renderHeatmap()}
          </div>

          {/* Monthly Calendar Grid Layout */}
          <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '1.5rem' }} className="compare-container">
            
            {/* Calendar Card */}
            <div className="glass-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>May 2026</h3>
                <span style={{ fontSize: '0.80rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)' }} /> Perfect Days Completed
                </span>
              </div>

              {/* Days of week */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center', fontWeight: 700, fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <div key={d}>{d}</div>)}
              </div>

              {/* Grid cells */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
                {daysArray.map((day, idx) => {
                  const dateStr = getDateString(day);
                  const status = getDateStatus(dateStr);
                  const styleStr = getCellClass(status);
                  
                  if (!day) return <div key={idx} style={{ aspectRatio: 1 }} />;

                  return (
                    <div
                      key={idx}
                      style={{
                        aspectRatio: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderRadius: '10px',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        position: 'relative',
                        transition: 'var(--transition)',
                        border: selectedDate === dateStr ? '2.5px solid var(--accent)' : '1px solid var(--border)',
                        boxShadow: selectedDate === dateStr ? 'var(--shadow-glow)' : 'none',
                        ...Object.fromEntries(styleStr.split(';').filter(Boolean).map(s => {
                          const [k, v] = s.split(':');
                          return [k.trim().replace(/-./g, x => x[1].toUpperCase()), v.trim()];
                        }))
                      }}
                      onClick={() => setSelectedDate(dateStr)}
                    >
                      {day}
                      
                      {/* Subtle perfect day crown visual */}
                      {status === 'perfect' && (
                        <span style={{ position: 'absolute', top: '2px', right: '3px', fontSize: '0.45rem' }}>👑</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Date Detail Card */}
            <div className="glass-card" style={{ height: 'fit-content' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.25rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                Breakdown: {selectedDate}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {getSelectedDateHabits().map((h, i) => {
                  const IconC = Icons[h.icon] || Icons.Check;
                  return (
                    <div key={i} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.75rem',
                      border: '1px solid var(--border)',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.01)'
                    }}>
                      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <div style={{ color: 'var(--text-muted)' }}>
                          <IconC size={16} />
                        </div>
                        <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{h.name}</span>
                      </div>

                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: h.status === 'completed' ? 'var(--success)' : h.status === 'partial' ? 'var(--warning)' : h.status === 'missed' ? 'var(--danger)' : 'var(--text-muted)'
                      }}>
                        {h.status}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Diary note linked to date if exists */}
              {db.moodJournal && db.moodJournal[selectedDate] && (
                <div style={{
                  marginTop: '1.25rem',
                  borderTop: '1px solid var(--border)',
                  paddingTop: '1rem'
                }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>Mood & Log:</span>
                  <div style={{
                    background: 'var(--primary-glow)',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border)'
                  }}>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                      <span>{db.moodJournal[selectedDate].mood}</span>
                      <span style={{ fontSize: '0.8rem' }}>Logged at {db.moodJournal[selectedDate].timestamp}</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--accent-muted)', fontStyle: 'italic', lineHeight: '1.3' }}>
                      "{db.moodJournal[selectedDate].journal}"
                    </p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </>
      )}

      {/* ==================== GRID VIEW (NEW PREMIUM SYSTEM) ==================== */}
      {viewMode === 'grid' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* A: Overview Metrics Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
            <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Grid Completion %</span>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)', marginTop: '0.25rem' }}>{metrics.completionRate}%</div>
            </div>
            
            <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Perfect Days (Grid)</span>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--success)', marginTop: '0.25rem' }}>{metrics.perfectDaysCount} Days</div>
            </div>

            <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Current Streak</span>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ff4500', marginTop: '0.25rem' }}>{metrics.currentStreak} Days</div>
            </div>

            <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Longest Streak</span>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--info)', marginTop: '0.25rem' }}>{metrics.longestStreak} Days</div>
            </div>
          </div>

          {/* B: Filter, Search, and Custom Range Selectors */}
          <div className="glass-card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', alignItems: 'center' }}>
              
              {/* Search */}
              <div style={{ position: 'relative' }}>
                <Icons.Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search habits..."
                  value={gridSearch}
                  onChange={(e) => setGridSearch(e.target.value)}
                  style={{ paddingLeft: '2.5rem' }}
                />
              </div>

              {/* Filtering */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icons.Filter size={16} style={{ color: 'var(--text-muted)' }} />
                <select
                  className="form-control"
                  value={gridFilter}
                  onChange={(e) => setGridFilter(e.target.value)}
                >
                  <option value="all">All Habits</option>
                  <option value="completed">Completed Only</option>
                  <option value="missed">Missed Only</option>
                  <option value="partial">Partial Only</option>
                  <optgroup label="Specific Habit">
                    {db.habits.map(h => (
                      <option key={h.id} value={h.id}>{h.name}</option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Range Selector */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Icons.Calendar size={16} style={{ color: 'var(--text-muted)' }} />
                <select
                  className="form-control"
                  value={dateRange}
                  onChange={(e) => {
                    setDateRange(e.target.value);
                    setGridOffset(0); // reset offset on shift
                  }}
                >
                  <option value="7days">Last 7 Days</option>
                  <option value="14days">Last 14 Days</option>
                  <option value="30days">Last 30 Days</option>
                  <option value="month">Current Month</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>

            </div>

            {/* Custom Inputs selector (visible only on custom selection) */}
            {dateRange === 'custom' && (
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <div style={{ flexGrow: 1 }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Start Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={customStart}
                    onChange={(e) => { setCustomStart(e.target.value); setGridOffset(0); }}
                  />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>End Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={customEnd}
                    onChange={(e) => { setCustomEnd(e.target.value); setGridOffset(0); }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* C: Date Navigation Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              className="btn btn-secondary"
              onClick={() => setGridOffset(prev => prev + 1)}
              style={{ display: 'flex', gap: '0.25rem', padding: '0.5rem 1rem' }}
            >
              <Icons.ChevronLeft size={16} />
              <span>Prev Period</span>
            </button>

            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent-muted)' }}>
              {activeDates.length > 0
                ? `${getFormatDateLabel(activeDates[0])} — ${getFormatDateLabel(activeDates[activeDates.length - 1])}`
                : "No Dates Selected"
              }
            </span>

            <button
              className="btn btn-secondary"
              onClick={() => setGridOffset(prev => Math.max(prev - 1, 0))}
              disabled={gridOffset === 0}
              style={{ display: 'flex', gap: '0.25rem', padding: '0.5rem 1rem' }}
            >
              <span>Next Period</span>
              <Icons.ChevronRight size={16} />
            </button>
          </div>

          {/* D: Sticky-Header Scrollable Habit Grid Table */}
          <div className="grid-table-container">
            <table className="grid-table">
              <thead>
                <tr>
                  <th>Habit</th>
                  {activeDates.map(date => (
                    <th key={date}>{getFormatDateLabel(date)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleHabits.length === 0 ? (
                  <tr>
                    <td colSpan={activeDates.length + 1} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                      No habits match the search, filters, or date metrics.
                    </td>
                  </tr>
                ) : (
                  visibleHabits.map((habit) => (
                    <tr key={habit.id} className="grid-habit-row">
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.85rem' }}>{habit.name}</span>
                        </div>
                      </td>
                      {activeDates.map((date) => {
                        const status = habit.history ? habit.history[date] : null;
                        const cellColor = getCellIndicatorColor(status);
                        
                        return (
                          <td key={date}>
                            <button
                              type="button"
                              className="grid-cell-btn"
                              style={{
                                background: cellColor || 'rgba(255, 255, 255, 0.03)',
                                border: status ? 'none' : '1px dashed var(--border)'
                              }}
                              title={`View ${habit.name} on ${date}`}
                              onClick={() => setActivePopupCell({ habit, date, status })}
                            >
                              {status === 'completed' && <span style={{ fontSize: '0.7rem', color: '#fff' }}>✓</span>}
                              {status === 'partial' && <span style={{ fontSize: '0.7rem', color: '#fff' }}>•</span>}
                              {status === 'missed' && <span style={{ fontSize: '0.7rem', color: '#fff' }}>✕</span>}
                              {status === 'skipped' && <span style={{ fontSize: '0.7rem', color: '#fff' }}>➔</span>}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* ==================== CELL DETAIL MODAL POPUP ==================== */}
      {activePopupCell && (
        <div className="modal-overlay" onClick={() => setActivePopupCell(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Habit Entry Details</h2>
              <button className="btn-icon" onClick={() => setActivePopupCell(null)}>
                <Icons.X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.2rem' }}>Habit Focus</span>
                <div style={{ fontSize: '1.1rem', fontWeight: 800 }}>{activePopupCell.habit.name}</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.2rem' }}>Target Date</span>
                  <div style={{ fontWeight: 600 }}>{activePopupCell.date}</div>
                </div>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.2rem' }}>Completion Status</span>
                  <span style={{
                    display: 'inline-block',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: getCellIndicatorColor(activePopupCell.status) || 'var(--text-muted)',
                    marginTop: '0.2rem'
                  }}>
                    {getCellStatusText(activePopupCell.status)}
                  </span>
                </div>
              </div>

              {activePopupCell.habit.notes && (
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>Habit Affirmations / Notes</span>
                  <p style={{
                    fontSize: '0.85rem',
                    color: 'var(--accent-muted)',
                    lineHeight: '1.4',
                    background: 'rgba(255, 255, 255, 0.02)',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '1px solid var(--border)'
                  }}>
                    {activePopupCell.habit.notes}
                  </p>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button className="btn btn-secondary" onClick={() => setActivePopupCell(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Styled block custom encapsulating grid stickiness and touch scroll cells */}
      <style>{`
        .grid-table-container {
          overflow: auto;
          max-height: 480px;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          position: relative;
          background: var(--bg-card);
        }
        .grid-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.85rem;
          text-align: center;
        }
        .grid-table th, .grid-table td {
          padding: 0.75rem;
          border: 1px solid var(--border);
          min-width: 80px;
          height: 48px;
        }
        .grid-table thead th {
          position: sticky;
          top: 0;
          background: var(--bg-card);
          z-index: 10;
          font-weight: 700;
          border-top: none;
        }
        .grid-table thead th:first-child {
          left: 0;
          z-index: 12;
          background: var(--bg-card);
          border-right: 2px solid var(--border);
        }
        .grid-table tbody td:first-child {
          position: sticky;
          left: 0;
          background: var(--bg-card);
          z-index: 8;
          text-align: left;
          font-weight: 600;
          min-width: 180px;
          border-right: 2px solid var(--border);
          white-space: nowrap;
          box-shadow: 2px 0 5px rgba(0, 0, 0, 0.2);
        }
        [data-theme="light"] .grid-table tbody td:first-child {
          box-shadow: 2px 0 5px rgba(0, 0, 0, 0.04);
        }
        .grid-habit-row:hover td {
          background-color: rgba(255, 255, 255, 0.015);
        }
        .grid-cell-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .grid-cell-btn:hover {
          transform: scale(1.15);
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}
