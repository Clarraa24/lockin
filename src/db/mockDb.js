// lock in - LocalStorage Mock Database Engine

export const INITIAL_USER = {
  username: "aditi_locks_in",
  fullName: "Aditi",
  email: "aditi@lockin.app",
  friendCode: "LCK-9832",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
  xp: 1250,
  level: "Focused", // Levels: Beginner, Consistent, Focused, Disciplined, Elite
  streak: 8,
  longestStreak: 15,
  consistencyScore: 84, // percentage
  privacyMode: "friends", // public, friends, private
  theme: "dark",
  notifications: true
};

export const INITIAL_HABITS = [
  {
    id: "habit-1",
    name: "Coding lock in",
    category: "Work",
    icon: "Code",
    frequency: "Daily",
    reminder: "20:00",
    notes: "Build the next-gen habit tracker app!",
    history: {
      "2026-05-29": "completed",
      "2026-05-28": "completed",
      "2026-05-27": "completed",
      "2026-05-26": "completed",
      "2026-05-25": "partial",
      "2026-05-24": "completed"
    }
  },
  {
    id: "habit-2",
    name: "Read 20 Pages",
    category: "Mind",
    icon: "Book",
    frequency: "Daily",
    reminder: "22:00",
    notes: "Currently reading 'Atomic Habits'",
    history: {
      "2026-05-29": "completed",
      "2026-05-28": "completed",
      "2026-05-27": "missed",
      "2026-05-26": "completed",
      "2026-05-25": "completed",
      "2026-05-24": "skipped"
    }
  },
  {
    id: "habit-3",
    name: "Gym Workout",
    category: "Health",
    icon: "Dumbbell",
    frequency: "Daily",
    reminder: "07:00",
    notes: "Push, Pull, Legs split",
    history: {
      "2026-05-29": "missed",
      "2026-05-28": "completed",
      "2026-05-27": "completed",
      "2026-05-26": "completed",
      "2026-05-25": "missed",
      "2026-05-24": "completed"
    }
  },
  {
    id: "habit-4",
    name: "Meditation",
    category: "Mind",
    icon: "Compass",
    frequency: "Daily",
    reminder: "08:30",
    notes: "10 mins mindfulness breathing",
    history: {
      "2026-05-29": "completed",
      "2026-05-28": "completed",
      "2026-05-27": "completed",
      "2026-05-26": "completed",
      "2026-05-25": "completed",
      "2026-05-24": "completed"
    }
  },
  {
    id: "habit-5",
    name: "Drink 3L Water",
    category: "Health",
    icon: "Droplets",
    frequency: "Daily",
    reminder: "14:00",
    notes: "Carry the smart bottle",
    history: {
      "2026-05-29": "completed",
      "2026-05-28": "completed",
      "2026-05-27": "partial",
      "2026-05-26": "completed",
      "2026-05-25": "completed",
      "2026-05-24": "completed"
    }
  }
];

// Friends list. Notice each friend has different habits they are working on!
export const INITIAL_FRIENDS = [];
export const INITIAL_FRIEND_REQUESTS = [];

export const INITIAL_GROUPS = [];

export const INITIAL_CHALLENGES = [];
export const ACHIEVEMENT_BADGES = [
  {
    id: "first_habit",
    name: "First Step",
    description: "Complete your first daily habit",
    icon: "⭐",
    xpReward: 100,
    unlocked: true,
    unlockedDate: "2026-05-24"
  },
  {
    id: "7_day_streak",
    name: "Week of Fire",
    description: "Achieve a 7-day habit streak",
    icon: "🔥",
    xpReward: 250,
    unlocked: true,
    unlockedDate: "2026-05-29"
  },
  {
    id: "30_day_streak",
    name: "Monthly Master",
    description: "Achieve a 30-day habit streak",
    icon: "👑",
    xpReward: 1000,
    unlocked: false
  },
  {
    id: "consistency_master",
    name: "Lock In Champ",
    description: "Maintain a consistency score above 90%",
    icon: "🎯",
    xpReward: 500,
    unlocked: false
  },
  {
    id: "challenge_champion",
    name: "Arena Victor",
    description: "Win any peer or group challenge",
    icon: "🏆",
    xpReward: 600,
    unlocked: false
  },
  {
    id: "perfect_week",
    name: "Flawless Execution",
    description: "Complete 100% of habits for 7 consecutive days",
    icon: "💯",
    xpReward: 400,
    unlocked: false
  }
];

export const MOTIVATIONAL_QUOTES = [
  "You do not rise to the level of your goals. You fall to the level of your systems. — James Clear",
  "We are what we repeatedly do. Excellence, then, is not an act, but a habit. — Aristotle",
  "The secret of your future is hidden in your daily routine. — Mike Murdock",
  "Lock in. Focus on the system, not the noise.",
  "Small daily improvements over time lead to stunning results. — Robin Sharma",
  "Consistency is the playground of dull minds, but the engine of true geniuses.",
  "Your habits will either make you or break you. Choose discipline over motivation."
];

export const AI_INSIGHTS_POOL = [
  {
    id: "welcome-1",
    insight: "Complete habits consistently to unlock personalized insights.",
    type: "info"
  }
];

export const MOODS = [
  { emoji: "🤩", label: "Excellent", score: 5 },
  { emoji: "🙂", label: "Good", score: 4 },
  { emoji: "😐", label: "Neutral", score: 3 },
  { emoji: "🙁", label: "Bad", score: 2 },
  { emoji: "😩", label: "Awful", score: 1 }
];

// Helper functions for LocalStorage management
export const loadDb = () => {
  try {
    const user = localStorage.getItem("lockin_user");
    const habits = localStorage.getItem("lockin_habits");
    const friends = localStorage.getItem("lockin_friends");
    const requests = localStorage.getItem("lockin_requests");
    const groups = localStorage.getItem("lockin_groups");
    const challenges = localStorage.getItem("lockin_challenges");
    const badges = localStorage.getItem("lockin_badges");
    const moodJournal = localStorage.getItem("lockin_mood_journal");
    const proofs = localStorage.getItem("lockin_proofs");

    return {
      user: user ? JSON.parse(user) : INITIAL_USER,
      habits: habits ? JSON.parse(habits) : INITIAL_HABITS,
      friends: friends ? JSON.parse(friends) : INITIAL_FRIENDS,
      requests: requests ? JSON.parse(requests) : INITIAL_FRIEND_REQUESTS,
      groups: groups ? JSON.parse(groups) : INITIAL_GROUPS,
      challenges: challenges ? JSON.parse(challenges) : INITIAL_CHALLENGES,
      badges: badges ? JSON.parse(badges) : ACHIEVEMENT_BADGES,
      moodJournal: moodJournal ? JSON.parse(moodJournal) : {},
      proofs: proofs ? JSON.parse(proofs) : []
    };
  } catch (e) {
    console.error("Failed to load local DB, resetting", e);
    return {
      user: INITIAL_USER,
      habits: INITIAL_HABITS,
      friends: INITIAL_FRIENDS,
      requests: INITIAL_FRIEND_REQUESTS,
      groups: INITIAL_GROUPS,
      challenges: INITIAL_CHALLENGES,
      badges: ACHIEVEMENT_BADGES,
      moodJournal: {},
      proofs: []
    };
  }
};

export const saveDb = (data) => {
  try {
    localStorage.setItem("lockin_user", JSON.stringify(data.user));
    localStorage.setItem("lockin_habits", JSON.stringify(data.habits));
    localStorage.setItem("lockin_friends", JSON.stringify(data.friends));
    localStorage.setItem("lockin_requests", JSON.stringify(data.requests));
    localStorage.setItem("lockin_groups", JSON.stringify(data.groups));
    localStorage.setItem("lockin_challenges", JSON.stringify(data.challenges));
    localStorage.setItem("lockin_badges", JSON.stringify(data.badges));
    localStorage.setItem("lockin_mood_journal", JSON.stringify(data.moodJournal));
    localStorage.setItem("lockin_proofs", JSON.stringify(data.proofs));
  } catch (e) {
    console.error("Failed to save local DB", e);
  }
};
