import React, { createContext, useContext, useState, useEffect } from 'react';
import { loadDb, saveDb, MOODS, AI_INSIGHTS_POOL, MOTIVATIONAL_QUOTES } from '../db/mockDb';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [db, setDb] = useState(loadDb());
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]);
  const [toasts, setToasts] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentQuote, setCurrentQuote] = useState(MOTIVATIONAL_QUOTES[0]);

  // Sync to local storage on database changes
  useEffect(() => {
    saveDb(db);
  }, [db]);

  // Rotates motivational quotes daily/on launch
  useEffect(() => {
    const randomQuote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
    setCurrentQuote(randomQuote);
  }, []);

  // Toast Helper
  const addToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // 1. Authentication Simulators
  const login = (email, password) => {
    // Simulated successful login
    addToast("Logged in successfully! 🔒", "success");
    return true;
  };

  const signup = (username, fullName, email) => {
    setDb(prev => {
      const updatedUser = {
        ...prev.user,
        username,
        fullName,
        email,
        friendCode: `LCK-${Math.floor(1000 + Math.random() * 9000)}`
      };
      return { ...prev, user: updatedUser };
    });
    addToast("Account created! Welcome to lock in! 🔒", "success");
  };

  const updateProfile = (fields) => {
    setDb(prev => ({
      ...prev,
      user: { ...prev.user, ...fields }
    }));
    addToast("Profile updated!", "success");
  };

  // Helper: compute streak, consistency score, and daily progress
  const getDailyProgress = (habitsList = db.habits) => {
    if (habitsList.length === 0) return 0;
    const today = currentDate;
    const completedCount = habitsList.filter(h => h.history && h.history[today] === 'completed').length;
    const partialCount = habitsList.filter(h => h.history && h.history[today] === 'partial').length;
    const totalToday = habitsList.length;
    
    // Partially completed habits count as 50%
    const progressScore = ((completedCount + (partialCount * 0.5)) / totalToday) * 100;
    return Math.round(progressScore);
  };

  const calculateStreak = (habitsList = db.habits) => {
    if (habitsList.length === 0) return { current: 0, longest: db.user.longestStreak };
    
    // Sort all dates present in any habit history
    const allDates = new Set();
    habitsList.forEach(h => {
      if (h.history) {
        Object.keys(h.history).forEach(d => allDates.add(d));
      }
    });

    const sortedDates = Array.from(allDates).sort((a, b) => new Date(b) - new Date(a));
    
    let currentStreak = 0;
    let longestStreak = db.user.longestStreak;
    let checkDate = new Date();
    
    // Simple streak calculation based on daily compliance
    let dayDiff = 0;
    while (true) {
      const dateStr = checkDate.toISOString().split('T')[0];
      const completedAny = habitsList.some(h => h.history && h.history[dateStr] === 'completed');
      
      if (completedAny) {
        currentStreak++;
        if (currentStreak > longestStreak) {
          longestStreak = currentStreak;
        }
      } else {
        // If not completed today, we don't break streak yet, but if not completed yesterday we do
        if (dayDiff > 0) {
          break;
        }
      }
      checkDate.setDate(checkDate.getDate() - 1);
      dayDiff++;
      if (dayDiff > 100) break; // guard
    }

    return { current: currentStreak, longest: longestStreak };
  };

  const calculateConsistencyScore = (habitsList = db.habits) => {
    if (habitsList.length === 0) return 0;
    let totalPossible = 0;
    let actualScore = 0;

    // Calculate over the last 30 days
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      
      habitsList.forEach(h => {
        totalPossible += 1;
        const status = h.history ? h.history[dateStr] : null;
        if (status === 'completed') actualScore += 1;
        if (status === 'partial') actualScore += 0.5;
        // skipped doesn't count against consistency in some systems, but here we treat skipped as not hurting nor helping (reduces possible score)
        if (status === 'skipped') totalPossible -= 1;
      });
    }

    if (totalPossible <= 0) return 100;
    return Math.round((actualScore / totalPossible) * 100);
  };

  const earnXp = (amount) => {
    setDb(prev => {
      const newXp = prev.user.xp + amount;
      let newLevel = prev.user.level;
      
      // Level Thresholds
      if (newXp >= 3500) newLevel = "Elite";
      else if (newXp >= 2000) newLevel = "Disciplined";
      else if (newXp >= 1000) newLevel = "Focused";
      else if (newXp >= 400) newLevel = "Consistent";
      else newLevel = "Beginner";

      if (newLevel !== prev.user.level) {
        addToast(`🎉 Level Up! You are now: ${newLevel}!`, "success");
      }

      return {
        ...prev,
        user: { ...prev.user, xp: newXp, level: newLevel }
      };
    });
  };

  // 2. Habit Management (CRUD)
  const toggleHabit = (habitId, status) => {
    // status can be: completed, partial, missed, skipped, null (reset)
    const today = currentDate;

    setDb(prev => {
      const updatedHabits = prev.habits.map(h => {
        if (h.id === habitId) {
          const newHistory = { ...h.history };
          if (status === null || newHistory[today] === status) {
            delete newHistory[today];
          } else {
            newHistory[today] = status;
          }
          return { ...h, history: newHistory };
        }
        return h;
      });

      // Recalculate User Stats
      const streakInfo = calculateStreak(updatedHabits);
      const consistency = calculateConsistencyScore(updatedHabits);

      // Trigger gamification XP rewards on new completion
      let xpEarned = 0;
      const oldHabit = prev.habits.find(h => h.id === habitId);
      const oldStatus = oldHabit.history ? oldHabit.history[today] : null;

      if (status === 'completed' && oldStatus !== 'completed') {
        xpEarned = 50; // XP for completing a habit
        setTimeout(() => addToast("+50 Daily XP! Completed habit ✅", "success"), 100);
      } else if (status === 'partial' && oldStatus !== 'completed' && oldStatus !== 'partial') {
        xpEarned = 25; // Partial XP
        setTimeout(() => addToast("+25 Daily XP! Partially completed 🟡", "info"), 100);
      } else if (status === 'skipped' && oldStatus !== 'skipped') {
        setTimeout(() => addToast("Habit skipped today ⏭️", "info"), 100);
      }

      // Check achievements
      const updatedBadges = [...prev.badges];
      let unlockedSomething = false;

      // Badges unlocks logic
      if (streakInfo.current >= 7 && !updatedBadges.find(b => b.id === '7_day_streak').unlocked) {
        updatedBadges.forEach(b => {
          if (b.id === '7_day_streak') {
            b.unlocked = true;
            b.unlockedDate = today;
            xpEarned += b.xpReward;
            unlockedSomething = true;
          }
        });
      }

      if (consistency >= 90 && !updatedBadges.find(b => b.id === 'consistency_master').unlocked) {
        updatedBadges.forEach(b => {
          if (b.id === 'consistency_master') {
            b.unlocked = true;
            b.unlockedDate = today;
            xpEarned += b.xpReward;
            unlockedSomething = true;
          }
        });
      }

      if (unlockedSomething) {
        setTimeout(() => addToast("🏆 New Achievement Unlocked!", "success"), 400);
      }

      const updatedUser = {
        ...prev.user,
        streak: streakInfo.current,
        longestStreak: streakInfo.longest,
        consistencyScore: consistency,
        xp: prev.user.xp + xpEarned
      };

      // Check level threshold again for safety
      if (updatedUser.xp >= 3500) updatedUser.level = "Elite";
      else if (updatedUser.xp >= 2000) updatedUser.level = "Disciplined";
      else if (updatedUser.xp >= 1000) updatedUser.level = "Focused";
      else if (updatedUser.xp >= 400) updatedUser.level = "Consistent";
      else updatedUser.level = "Beginner";

      return {
        ...prev,
        habits: updatedHabits,
        badges: updatedBadges,
        user: updatedUser
      };
    });
  };

  const createHabit = (name, category, icon, frequency, reminder, notes) => {
    const newHabit = {
      id: `habit-${Date.now()}`,
      name,
      category,
      icon: icon || "Check",
      frequency: frequency || "Daily",
      reminder: reminder || "09:00",
      notes: notes || "",
      history: {}
    };

    setDb(prev => ({
      ...prev,
      habits: [...prev.habits, newHabit]
    }));

    addToast(`Habit "${name}" created! 🎯`, "success");
    earnXp(30); // Creation XP
  };

  const deleteHabit = (habitId) => {
    setDb(prev => ({
      ...prev,
      habits: prev.habits.filter(h => h.id !== habitId)
    }));
    addToast("Habit deleted", "info");
  };

  const editHabit = (habitId, fields) => {
    setDb(prev => ({
      ...prev,
      habits: prev.habits.map(h => (h.id === habitId ? { ...h, ...fields } : h))
    }));
    addToast("Habit updated!", "success");
  };

  // 3. Social Engine (Friends & Groups)
  const addFriend = (code) => {
    // Look up in requests or hardcode a new friend simulator
    if (!code) return;
    
    // Simulate finding a friend
    const newFriend = {
      id: `friend-${Date.now()}`,
      fullName: `User ${code}`,
      username: `locked_in_${code.toLowerCase().replace('-', '')}`,
      friendCode: code,
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 999999)}?w=150`,
      xp: 800,
      level: "Consistent",
      streak: 4,
      longestStreak: 8,
      consistencyScore: 72,
      perfectDays: 3,
      totalCompleted: 15,
      weeklyCompletionRate: 75,
      monthlyCompletionRate: 70,
      xpEarnedThisMonth: 300,
      badges: ["first_habit"],
      privacyMode: "friends",
      habits: [
        { name: "Push Ups", completed: true, status: "completed" },
        { name: "Drink Water", completed: false, status: "pending" }
      ],
      proof: null
    };

    setDb(prev => ({
      ...prev,
      friends: [...prev.friends, newFriend]
    }));

    addToast("Friend added successfully! 🤝", "success");
  };

  const handleFriendRequest = (requestId, accept = true) => {
    setDb(prev => {
      const acceptedReq = prev.requests.find(r => r.id === requestId);
      const remainingRequests = prev.requests.filter(r => r.id !== requestId);
      
      if (!accept || !acceptedReq) {
        return { ...prev, requests: remainingRequests };
      }

      const newFriend = {
        id: `friend-${Date.now()}`,
        fullName: acceptedReq.fullName,
        username: acceptedReq.username,
        friendCode: acceptedReq.friendCode,
        avatar: acceptedReq.avatar,
        xp: 1100,
        level: "Focused",
        streak: 7,
        longestStreak: 12,
        consistencyScore: 82,
        perfectDays: 6,
        totalCompleted: 35,
        weeklyCompletionRate: 85,
        monthlyCompletionRate: 80,
        xpEarnedThisMonth: 500,
        badges: ["first_habit", "7_day_streak"],
        privacyMode: "friends",
        habits: [
          { name: "Running", completed: false, status: "pending" },
          { name: "LeetCode Prep", completed: true, status: "completed" }
        ],
        proof: null
      };

      return {
        ...prev,
        requests: remainingRequests,
        friends: [...prev.friends, newFriend]
      };
    });

    addToast(accept ? "Friend request accepted! 🤝" : "Request declined", "info");
  };

  const createGroup = (name, description, groupHabits) => {
    const newGroup = {
      id: `group-${Date.now()}`,
      name,
      description,
      members: [db.user.username],
      habits: groupHabits,
      weeklyRankings: [
        { username: db.user.username, score: db.user.consistencyScore, xp: 0 }
      ]
    };

    setDb(prev => ({
      ...prev,
      groups: [...prev.groups, newGroup]
    }));

    addToast(`Group "${name}" created! 👥`, "success");
    earnXp(50);
  };

  // 4. Accountability Proof Engine
  const uploadProof = (habitName, imageFile, caption) => {
    const imagePlaceholder = imageFile || "https://images.unsplash.com/photo-1517842645767-c639042777db?w=400"; // journal/study mock
    
    const newProof = {
      id: `proof-${Date.now()}`,
      username: db.user.username,
      fullName: db.user.fullName,
      avatar: db.user.avatar,
      habitName,
      image: imagePlaceholder,
      caption: caption || "Locking in today! Let's get it! 🔒💪",
      timestamp: "Just now",
      reactions: []
    };

    setDb(prev => ({
      ...prev,
      proofs: [newProof, ...prev.proofs]
    }));

    addToast("Proof uploaded! Waiting for friends to react... 📱", "success");
    earnXp(40); // Proof reward

    // Dynamic Friend reaction generator! Simulates real-time push/social response
    setTimeout(() => {
      setDb(prev => {
        const friendPool = [...prev.friends];
        if (friendPool.length === 0) return prev;
        
        const emojiOptions = ["🔥", "💯", "👍", "🎯"];
        
        // Select 1-2 random friends to react
        const updatedProofs = prev.proofs.map(p => {
          if (p.id === newProof.id) {
            const extraReactions = [];
            const friendsToReactCount = Math.floor(Math.random() * 2) + 1;
            for (let i = 0; i < friendsToReactCount; i++) {
              extraReactions.push(emojiOptions[Math.floor(Math.random() * emojiOptions.length)]);
            }
            return {
              ...p,
              reactions: [...p.reactions, ...extraReactions]
            };
          }
          return p;
        });

        // Trigger friend notification toast
        const actingFriend = friendPool[Math.floor(Math.random() * friendPool.length)];
        addToast(`${actingFriend.fullName} reacted 🔥 to your proof!`, "info");

        return {
          ...prev,
          proofs: updatedProofs
        };
      });
    }, 4000);
  };

  const reactToProof = (proofId, emoji) => {
    setDb(prev => {
      const updatedProofs = prev.proofs.map(p => {
        if (p.id === proofId) {
          return {
            ...p,
            reactions: [...p.reactions, emoji]
          };
        }
        return p;
      });

      // Also support updating friend's own static mock proof
      const updatedFriends = prev.friends.map(f => {
        if (f.proof && f.id === proofId) {
          return {
            ...f,
            proof: {
              ...f.proof,
              reactions: [...f.proof.reactions, emoji]
            }
          };
        }
        return f;
      });

      return {
        ...prev,
        proofs: updatedProofs,
        friends: updatedFriends
      };
    });
    addToast(`You reacted with ${emoji}!`, "success");
  };

  // 5. Challenges
  const joinChallenge = (challengeId) => {
    setDb(prev => ({
      ...prev,
      challenges: prev.challenges.map(c => {
        if (c.id === challengeId) {
          return {
            ...c,
            participants: [...c.participants, prev.user.username],
            userProgress: 0
          };
        }
        return c;
      })
    }));
    addToast("Joined the challenge! Focus and build consistency! 🏁", "success");
  };

  const incrementChallengeProgress = (challengeId) => {
    setDb(prev => {
      let earnedXp = 0;
      const updatedChallenges = prev.challenges.map(c => {
        if (c.id === challengeId) {
          const nextProgress = Math.min(c.userProgress + 1, c.targetProgress);
          if (nextProgress === c.targetProgress && c.userProgress < c.targetProgress) {
            earnedXp = 500; // Challenge complete bonus!
            setTimeout(() => addToast("🏆 Challenge Completed! +500 XP!", "success"), 200);
          } else {
            earnedXp = 20; // Progress bonus
          }
          return { ...c, userProgress: nextProgress };
        }
        return c;
      });

      return {
        ...prev,
        challenges: updatedChallenges,
        user: { ...prev.user, xp: prev.user.xp + earnedXp }
      };
    });
  };

  // 6. Mood and Daily Journal
  const setMoodAndJournal = (moodEmoji, journalText) => {
    const today = currentDate;
    setDb(prev => {
      const updatedMoodJournal = { ...prev.moodJournal };
      updatedMoodJournal[today] = {
        mood: moodEmoji,
        journal: journalText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      return {
        ...prev,
        moodJournal: updatedMoodJournal
      };
    });

    addToast("Daily mood and log updated! 📓", "success");
    earnXp(15);
  };

  return (
    <AppContext.Provider
      value={{
        db,
        toasts,
        activeTab,
        setActiveTab,
        currentDate,
        currentQuote,
        addToast,
        login,
        signup,
        updateProfile,
        toggleHabit,
        createHabit,
        deleteHabit,
        editHabit,
        addFriend,
        handleFriendRequest,
        createGroup,
        uploadProof,
        reactToProof,
        joinChallenge,
        incrementChallengeProgress,
        setMoodAndJournal,
        getDailyProgress,
        calculateConsistencyScore
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
