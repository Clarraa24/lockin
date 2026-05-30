import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AI_INSIGHTS_POOL } from '../db/mockDb';
import * as Icons from 'lucide-react';

export default function Analytics() {
  const { db } = useApp();
  const [activeTab, setActiveTab] = useState('insights'); // insights, charts, coach
  
  // AI Coach Chat
  const [chatMessages, setChatMessages] = useState([
    { sender: 'coach', text: "Hello! I am your lock in AI productivity coach. I've analyzed your weekly habits. What would you like to improve today?", timestamp: "Just now" }
  ]);
  const [chatInput, setChatInput] = useState('');

  const sendCoachMessage = (textToSend = chatInput) => {
    const text = textToSend || chatInput;
    if (!text.trim()) return;

    const userMsg = { sender: 'user', text, timestamp: "Just now" };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput('');

    // Generate responsive AI Coach answers!
    setTimeout(() => {
      let coachResponse = "You are doing great! Focus on sticking to your morning routine to build compounding habits.";
      const query = text.toLowerCase();

      if (query.includes('improve') || query.includes('consistency')) {
        coachResponse = `To improve your consistency (currently at ${db.user.consistencyScore}%), I recommend picking your lowest performing habit and moving it to early morning. Starting the day with a small win creates momentum!`;
      } else if (query.includes('analyze') || query.includes('growth') || query.includes('report')) {
        coachResponse = `Analysis complete: You locked in an amazing ${db.user.streak}-day streak! Your most consistent habit is "Meditation" (100% compliance). Your primary growth area is "Gym Workout" which drops on Fridays. Try setting a reminder 1 hour earlier.`;
      } else if (query.includes('leetcode') || query.includes('code')) {
        coachResponse = "Your 'Coding' habit has improved. You are averaging 95% compliance in the Code & Coffee group. Keep pushing daily commits!";
      }

      const coachMsg = { sender: 'coach', text: coachResponse, timestamp: "Just now" };
      setChatMessages((prev) => [...prev, coachMsg]);
    }, 1000);
  };

  const getWeekBarPercent = (dayIndex) => {
    // Simulated weekly percentage values
    const days = [75, 80, 95, 90, 85, 60, 98];
    return days[dayIndex] || 50;
  };

  return (
    <div>
      <div className="view-header">
        <div className="view-title-container">
          <p>Productivity Diagnostics</p>
          <h1>Analytics & AI Coach</h1>
        </div>
      </div>

      {/* Analytics Sub-Tabs */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--border)',
        marginBottom: '2rem',
        gap: '1.5rem',
        overflowX: 'auto',
        paddingBottom: '0.2rem'
      }}>
        {['insights', 'charts', 'coach'].map((tab) => (
          <button
            key={tab}
            style={{
              padding: '0.75rem 0.25rem',
              border: 'none',
              background: 'transparent',
              color: activeTab === tab ? 'var(--text)' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.95rem',
              cursor: 'pointer',
              borderBottom: activeTab === tab ? '2px solid var(--text)' : '2px solid transparent',
              transition: 'var(--transition)',
              textTransform: 'capitalize'
            }}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'coach' ? 'AI Productivity Coach' : tab}
          </button>
        ))}
      </div>

      {/* TAB 1: AI INSIGHTS CARDS */}
      {activeTab === 'insights' && (
        <div>
          {/* Main Insights list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="glass-card glass-card-glow">
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, marginBottom: '0.5rem' }}>Generative Performance Insights</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Based on your actual habit data and weekly social activity.</p>
            </div>

            {AI_INSIGHTS_POOL.map((item) => (
              <div key={item.id} className="glass-card" style={{
                display: 'flex',
                gap: '1.25rem',
                alignItems: 'center'
              }}>
                <div style={{
                  padding: '0.75rem',
                  borderRadius: '12px',
                  background: 'var(--primary-glow)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {item.type === 'positive' && <Icons.Heart size={22} />}
                  {item.type === 'stat' && <Icons.BarChart3 size={22} />}
                  {item.type === 'trend' && <Icons.TrendingUp size={22} />}
                  {item.type === 'recommendation' && <Icons.HelpCircle size={22} />}
                </div>
                
                <p style={{
                  fontSize: '0.95rem',
                  lineHeight: '1.5',
                  color: 'var(--accent-muted)'
                }} dangerouslySetInnerHTML={{ __html: item.insight }} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: MINIMAL CHARTS */}
      {activeTab === 'charts' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="compare-container">
          
          {/* Weekly Bar Chart */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.5rem' }}>Weekly Completion Trends</h3>
            
            <div style={{
              display: 'flex',
              height: '180px',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              paddingBottom: '1rem',
              borderBottom: '1px solid var(--border)',
              marginBottom: '1rem'
            }}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
                const percent = getWeekBarPercent(idx);
                return (
                  <div key={day} style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem',
                    flexGrow: 1
                  }}>
                    <div style={{
                      width: '24px',
                      height: `${percent * 1.5}px`,
                      maxHeight: '150px',
                      background: 'var(--primary)',
                      borderRadius: '4px 4px 0 0',
                      boxShadow: 'var(--shadow-glow)',
                      transition: 'height 0.3s ease'
                    }} title={`${percent}%`} />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>{day}</span>
                  </div>
                );
              })}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center' }}>Daily compliance score average: **84.8%**</p>
          </div>

          {/* Monthly Completion Line/Bar */}
          <div className="glass-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.5rem' }}>Monthly Growth Score</h3>
            
            <div style={{
              display: 'flex',
              height: '180px',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              paddingBottom: '1rem',
              borderBottom: '1px solid var(--border)',
              marginBottom: '1rem'
            }}>
              {['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'].map((wk, idx) => {
                const val = [65, 74, 82, 88][idx];
                return (
                  <div key={wk} style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem',
                    flexGrow: 1
                  }}>
                    <div style={{
                      width: '40px',
                      height: `${val * 1.5}px`,
                      background: 'var(--info)',
                      borderRadius: '4px 4px 0 0',
                      transition: 'height 0.3s ease'
                    }} title={`${val}%`} />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>{wk}</span>
                  </div>
                );
              })}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center' }}>Consistency improved by **14%** this month!</p>
          </div>

        </div>
      )}

      {/* TAB 3: AI COACH CHAT */}
      {activeTab === 'coach' && (
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', height: '480px', padding: 0 }}>
            
            {/* Coach Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem 1.5rem',
              borderBottom: '1px solid var(--border)',
              background: 'rgba(255, 255, 255, 0.01)'
            }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'var(--primary-glow)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800
              }}>
                AI
              </div>
              <div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 800 }}>lock in AI Coach</h3>
                <span style={{ fontSize: '0.7rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success)' }} /> Online & Ready
                </span>
              </div>
            </div>

            {/* Chat Messages */}
            <div style={{
              flexGrow: 1,
              padding: '1.5rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              {chatMessages.map((msg, i) => {
                const isCoach = msg.sender === 'coach';
                return (
                  <div key={i} style={{
                    alignSelf: isCoach ? 'flex-start' : 'flex-end',
                    maxWidth: '80%',
                    background: isCoach ? 'var(--border)' : 'var(--accent)',
                    color: isCoach ? 'var(--text)' : 'var(--bg)',
                    padding: '0.75rem 1rem',
                    borderRadius: '14px',
                    borderBottomLeftRadius: isCoach ? '4px' : '14px',
                    borderBottomRightRadius: isCoach ? '14px' : '4px',
                    fontSize: '0.9rem',
                    lineHeight: '1.4'
                  }}>
                    {msg.text}
                  </div>
                );
              })}
            </div>

            {/* Prompt presets */}
            <div style={{ display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem', overflowX: 'auto', borderTop: '1px solid var(--border)' }}>
              <button
                className="btn btn-secondary"
                style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', borderRadius: 'var(--radius-full)', whiteSpace: 'nowrap' }}
                onClick={() => sendCoachMessage("How can I improve my consistency?")}
              >
                How can I improve my consistency?
              </button>
              <button
                className="btn btn-secondary"
                style={{ padding: '0.35rem 0.75rem', fontSize: '0.75rem', borderRadius: 'var(--radius-full)', whiteSpace: 'nowrap' }}
                onClick={() => sendCoachMessage("Analyze my weekly growth")}
              >
                Analyze my weekly growth
              </button>
            </div>

            {/* Chat Input */}
            <form
              onSubmit={(e) => { e.preventDefault(); sendCoachMessage(); }}
              style={{
                display: 'flex',
                padding: '0.75rem 1rem',
                gap: '0.75rem',
                borderTop: '1px solid var(--border)'
              }}
            >
              <input
                type="text"
                className="form-control"
                placeholder="Ask your AI Coach..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
              />
              <button className="btn btn-primary" type="submit" style={{ padding: '0.5rem 1rem' }}>
                <Icons.Send size={16} />
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
