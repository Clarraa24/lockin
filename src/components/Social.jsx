import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import * as Icons from 'lucide-react';

const MOCK_PROOF_IMAGES = [
  { url: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=400", label: "📚 Study/Notes" },
  { url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400", label: "🏋️‍♂️ Workout Gym" },
  { url: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=400", label: "💻 Code Editor" },
  { url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400", label: "🧘‍♀️ Yoga/Meditation" },
  { url: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=400", label: "☕ Work Desk" }
];

export default function Social() {
  const {
    db,
    addFriend,
    handleFriendRequest,
    createGroup,
    uploadProof,
    reactToProof
  } = useApp();

  const [socialTab, setSocialTab] = useState('friends'); // friends, feed, groups, requests
  const [friendCodeInput, setFriendCodeInput] = useState('');
  
  // Create Group Form
  const [groupName, setGroupName] = useState('');
  const [groupDesc, setGroupDesc] = useState('');
  const [groupHabit, setGroupHabit] = useState('');

  // Proof Upload Form
  const [proofHabit, setProofHabit] = useState('');
  const [proofImage, setProofImage] = useState(MOCK_PROOF_IMAGES[0].url);
  const [proofCaption, setProofCaption] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);

  const handleAddFriendSubmit = (e) => {
    e.preventDefault();
    if (!friendCodeInput.trim()) return;
    addFriend(friendCodeInput);
    setFriendCodeInput('');
  };

  const handleCreateGroupSubmit = (e) => {
    e.preventDefault();
    if (!groupName.trim()) return;
    createGroup(groupName, groupDesc, groupHabit ? [groupHabit] : ["Focus Session"]);
    setGroupName('');
    setGroupDesc('');
    setGroupHabit('');
  };

  const handleUploadProofSubmit = (e) => {
    e.preventDefault();
    if (!proofHabit) return;
    uploadProof(proofHabit, proofImage, proofCaption);
    setProofHabit('');
    setProofCaption('');
    setShowUploadModal(false);
  };

  const copyFriendCode = () => {
    navigator.clipboard.writeText(db.user.friendCode);
    alert(`Copied Friend Code: ${db.user.friendCode}`);
  };

  return (
    <div>
      <div className="view-header">
        <div className="view-title-container">
          <p>Social Accountability</p>
          <h1>Lock In Together</h1>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => setShowUploadModal(true)}>
            <Icons.UploadCloud size={18} />
            <span>Upload Proof</span>
          </button>
        </div>
      </div>

      {/* Social Sub-Tabs */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--border)',
        marginBottom: '2rem',
        gap: '1.5rem',
        overflowX: 'auto',
        paddingBottom: '0.2rem'
      }}>
        {['friends', 'feed', 'groups', 'requests'].map((tab) => (
          <button
            key={tab}
            style={{
              padding: '0.75rem 0.25rem',
              border: 'none',
              background: 'transparent',
              color: socialTab === tab ? 'var(--text)' : 'var(--text-muted)',
              fontWeight: 600,
              fontSize: '0.95rem',
              cursor: 'pointer',
              borderBottom: socialTab === tab ? '2px solid var(--text)' : '2px solid transparent',
              transition: 'var(--transition)',
              textTransform: 'capitalize'
            }}
            onClick={() => setSocialTab(tab)}
          >
            {tab === 'requests' ? `Requests (${db.requests.length})` : tab}
          </button>
        ))}
      </div>

      {/* TAB 1: FRIENDS LIST */}
      {socialTab === 'friends' && (
        <div>
          {/* Add Friend Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }} className="compare-container">
            <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h4 style={{ fontWeight: 700, marginBottom: '0.25rem' }}>Your Unique Invite Code</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Share it to add accountability buddies.</p>
              </div>
              <button className="btn btn-secondary" onClick={copyFriendCode} style={{ display: 'flex', gap: '0.5rem', fontWeight: 700 }}>
                <Icons.Share2 size={16} />
                <span>{db.user.friendCode}</span>
              </button>
            </div>

            <div className="glass-card">
              <form onSubmit={handleAddFriendSubmit} style={{ display: 'flex', gap: '0.75rem' }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Friend Code (e.g. LCK-1102)"
                  value={friendCodeInput}
                  onChange={(e) => setFriendCodeInput(e.target.value)}
                  style={{ flexGrow: 1 }}
                />
                <button className="btn btn-primary" type="submit">Add</button>
              </form>
            </div>
          </div>

          {/* Friends Loop */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {db.friends.map((friend) => (
              <div key={friend.id} className="glass-card" style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem'
              }}>
                {/* Profile header */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid var(--border)',
                  paddingBottom: '1rem',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <img src={friend.avatar} alt={friend.fullName} style={{ width: '52px', height: '52px', borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--border)' }} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <h3 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{friend.fullName}</h3>
                        <span style={{ fontSize: '0.75rem', background: 'var(--border)', padding: '0.1rem 0.4rem', borderRadius: '4px', color: 'var(--text-muted)' }}>@{friend.username}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.2rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        <span>Lvl {friend.xp >= 3500 ? "5" : friend.xp >= 2000 ? "4" : friend.xp >= 1000 ? "3" : "2"} {friend.level}</span>
                        <span>•</span>
                        <span>{friend.xp} XP</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ff4500', display: 'flex', alignItems: 'center', gap: '0.25rem', justifyContent: 'flex-end' }}>
                        <Icons.Flame size={18} /> {friend.streak}
                      </div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>Streak</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--info)' }}>{friend.consistencyScore}%</div>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>Consistency</span>
                    </div>
                  </div>
                </div>

                {/* Friend's habits section showing they have DIFFERENT habits! */}
                <div>
                  <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
                    Working On Today:
                  </h4>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    {friend.habits.map((h, i) => (
                      <div key={i} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.4rem 0.75rem',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-md)',
                        fontSize: '0.85rem'
                      }}>
                        <span style={{
                          color: h.status === 'completed' ? 'var(--success)' : h.status === 'missed' ? 'var(--danger)' : 'var(--text-muted)',
                          display: 'flex',
                          alignItems: 'center'
                        }}>
                          {h.status === 'completed' && <Icons.CheckCircle2 size={14} />}
                          {h.status === 'missed' && <Icons.XCircle size={14} />}
                          {h.status === 'pending' && <Icons.Clock size={14} />}
                        </span>
                        <span style={{
                          fontWeight: 500,
                          textDecoration: h.status === 'completed' ? 'line-through' : 'none',
                          color: h.status === 'completed' ? 'var(--text-muted)' : 'var(--text)'
                        }}>{h.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Friend Badges */}
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginRight: '0.25rem' }}>Badges:</span>
                  {friend.badges.map((b) => (
                    <span key={b} style={{
                      fontSize: '0.7rem',
                      background: 'var(--border)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      color: 'var(--text)',
                      fontWeight: 500
                    }}>
                      {b.replace('_', ' ').toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: ACCOUNTABILITY FEED */}
      {socialTab === 'feed' && (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          
          {/* Form Trigger Card */}
          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', cursor: 'pointer' }} onClick={() => setShowUploadModal(true)}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} className="sidebar-avatar">
              <img src={db.user.avatar} alt="user avatar" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
            </div>
            <div style={{ flexGrow: 1, background: 'rgba(255, 255, 255, 0.03)', padding: '0.75rem 1.25rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Locked in on something? Upload accountability proof...
            </div>
          </div>

          {/* Proof Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            {/* Direct Friend Uploads Preloaded */}
            {db.friends.filter(f => f.proof).map((friend) => (
              <div key={friend.id} className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '1.25rem' }}>
                  <img src={friend.avatar} alt={friend.fullName} style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{friend.fullName}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>@{friend.username}</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}>Verified Proof: {friend.proof.habitName}</span>
                  </div>
                  <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{friend.proof.timestamp}</span>
                </div>

                <img src={friend.proof.image} alt="Proof" style={{ width: '100%', maxHeight: '350px', objectFit: 'cover', borderY: '1px solid var(--border)' }} />

                <div style={{ padding: '1.25rem' }}>
                  <p style={{ fontSize: '0.95rem', marginBottom: '1rem', lineHeight: '1.4' }}>{friend.proof.caption}</p>
                  
                  {/* Reactions bar */}
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    {["👍", "🔥", "🎯", "💯"].map(emoji => {
                      const count = friend.proof.reactions.filter(r => r === emoji).length;
                      return (
                        <button
                          key={emoji}
                          className="btn"
                          style={{
                            padding: '0.4rem 0.8rem',
                            fontSize: '0.8rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid var(--border)',
                            borderRadius: '8px',
                            display: 'flex',
                            gap: '0.25rem',
                            alignItems: 'center'
                          }}
                          onClick={() => reactToProof(friend.id, emoji)}
                        >
                          <span>{emoji}</span>
                          <span style={{ fontWeight: 700 }}>{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}

            {/* User Active Uploads Loop */}
            {db.proofs.map((proof) => (
              <div key={proof.id} className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '1.25rem' }}>
                  <img src={proof.avatar} alt={proof.fullName} style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{proof.fullName}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>@{proof.username}</span>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}>Verified Proof: {proof.habitName}</span>
                  </div>
                  <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{proof.timestamp}</span>
                </div>

                <img src={proof.image} alt="Proof" style={{ width: '100%', maxHeight: '350px', objectFit: 'cover' }} />

                <div style={{ padding: '1.25rem' }}>
                  <p style={{ fontSize: '0.95rem', marginBottom: '1rem', lineHeight: '1.4' }}>{proof.caption}</p>
                  
                  {/* User Reactions display */}
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    {["👍", "🔥", "🎯", "💯"].map(emoji => {
                      const count = proof.reactions.filter(r => r === emoji).length;
                      return (
                        <button
                          key={emoji}
                          className="btn"
                          style={{
                            padding: '0.4rem 0.8rem',
                            fontSize: '0.8rem',
                            background: 'rgba(255, 255, 255, 0.03)',
                            border: '1px solid var(--border)',
                            borderRadius: '8px',
                            display: 'flex',
                            gap: '0.25rem',
                            alignItems: 'center'
                          }}
                          onClick={() => reactToProof(proof.id, emoji)}
                        >
                          <span>{emoji}</span>
                          <span style={{ fontWeight: 700 }}>{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      )}

      {/* TAB 3: ACCOUNTABILITY GROUPS */}
      {socialTab === 'groups' && (
        <div>
          {/* Creator and Join layout */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '2rem' }} className="compare-container">
            {/* List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {db.groups.map((group) => (
                <div key={group.id} className="glass-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>{group.name}</h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.2rem' }}>{group.description}</p>
                    </div>
                    <span style={{
                      fontSize: '0.75rem',
                      background: 'var(--primary-glow)',
                      color: 'var(--primary)',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '8px',
                      fontWeight: 600
                    }}>
                      {group.members.length} Members
                    </span>
                  </div>

                  {/* Group habits */}
                  <div style={{ marginBottom: '1.25rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>Group Focus Habits:</span>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {group.habits.map((gh, idx) => (
                        <span key={idx} style={{ fontSize: '0.8rem', background: 'var(--border)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                          🎯 {gh}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Rankings */}
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>Weekly Rank Standings:</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {group.weeklyRankings.map((rank, rIdx) => (
                        <div key={rIdx} style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '0.5rem 0.75rem',
                          background: 'rgba(255, 255, 255, 0.01)',
                          border: '1px solid var(--border)',
                          borderRadius: '6px',
                          fontSize: '0.85rem'
                        }}>
                          <span style={{ fontWeight: 600 }}>{rIdx + 1}. @{rank.username}</span>
                          <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{rank.score}% Consistency</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Creator form */}
            <div className="glass-card" style={{ height: 'fit-content' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.25rem' }}>Create a Group</h3>
              <form onSubmit={handleCreateGroupSubmit}>
                <div className="form-group">
                  <label>Group Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Morning Routine, Commit Daily"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    className="form-control"
                    placeholder="Set group rules & focus goals..."
                    value={groupDesc}
                    onChange={(e) => setGroupDesc(e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                  <label>Group Target Habit</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Sleep early, Gym, Leetcode"
                    value={groupHabit}
                    onChange={(e) => setGroupHabit(e.target.value)}
                  />
                </div>

                <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>Create Group</button>
              </form>
            </div>

          </div>
        </div>
      )}

      {/* TAB 4: FRIEND REQUESTS */}
      {socialTab === 'requests' && (
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
          <div className="glass-card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '1.25rem' }}>Pending Friend Invites</h3>
            
            {db.requests.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0' }}>No pending requests.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {db.requests.map((req) => (
                  <div key={req.id} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.01)'
                  }}>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                      <img src={req.avatar} alt={req.fullName} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                      <div>
                        <h4 style={{ fontWeight: 600, fontSize: '0.9rem' }}>{req.fullName}</h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>@{req.username}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={() => handleFriendRequest(req.id, true)}>Accept</button>
                      <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', color: 'var(--danger)', borderColor: 'var(--border)' }} onClick={() => handleFriendRequest(req.id, false)}>Decline</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Proof Upload Modal Overlay */}
      {showUploadModal && (
        <div className="modal-overlay" onClick={() => setShowUploadModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Upload Habit Proof</h2>
              <button className="btn-icon" onClick={() => setShowUploadModal(false)}>
                <Icons.X size={18} />
              </button>
            </div>

            <form onSubmit={handleUploadProofSubmit}>
              <div className="form-group">
                <label>Select Habit to Verify</label>
                <select
                  className="form-control"
                  value={proofHabit}
                  onChange={(e) => setProofHabit(e.target.value)}
                  required
                >
                  <option value="">-- Choose Habit --</option>
                  {db.habits.map((h) => (
                    <option key={h.id} value={h.name}>{h.name}</option>
                  ))}
                </select>
              </div>

              {/* Template Image Selectors */}
              <div className="form-group">
                <label>Select Verification Photo Preset</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.4rem', marginTop: '0.25rem' }}>
                  {MOCK_PROOF_IMAGES.map((img) => (
                    <div
                      key={img.label}
                      style={{
                        height: '55px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        backgroundImage: `url(${img.url})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        border: proofImage === img.url ? '2.5px solid var(--primary)' : '1px solid var(--border)',
                        position: 'relative'
                      }}
                      onClick={() => setProofImage(img.url)}
                    >
                      <span style={{
                        position: 'absolute',
                        bottom: '2px',
                        left: '2px',
                        fontSize: '0.45rem',
                        background: 'rgba(0,0,0,0.7)',
                        padding: '1px 3px',
                        borderRadius: '2px',
                        fontWeight: 600,
                        color: '#fff'
                      }}>{img.label.split(' ')[1]}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '1.75rem' }}>
                <label>Caption / Notes</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Tell your friends how you locked in today!"
                  value={proofCaption}
                  onChange={(e) => setProofCaption(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowUploadModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={!proofHabit}>Post Proof</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
