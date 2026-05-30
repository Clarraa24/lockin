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
export const INITIAL_FRIENDS = [
  {
    id: "friend-1",
    fullName: "Emily Chen",
    username: "emily_glows",
    friendCode: "LCK-1102",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    xp: 2850,
    level: "Disciplined",
    streak: 12,
    longestStreak: 30,
    consistencyScore: 94,
    perfectDays: 18,
    totalCompleted: 85,
    weeklyCompletionRate: 95,
    monthlyCompletionRate: 93,
    xpEarnedThisMonth: 1200,
    badges: ["consistency_master", "early_bird", "perfect_week"],
    privacyMode: "friends",
    // Emily's unique habits
    habits: [
      { name: "Morning Yoga", completed: true, status: "completed" },
      { name: "Daily Sketch", completed: true, status: "completed" },
      { name: "Journaling", completed: true, status: "completed" },
      { name: "Read 10 mins", completed: false, status: "pending" }
    ],
    proof: {
      habitName: "Morning Yoga",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400",
      caption: "Sunrise flows to start the day right! 🌅🧘‍♀️",
      timestamp: "Today, 7:15 AM",
      reactions: ["👍", "🔥", "💯"]
    }
  },
  {
    id: "friend-2",
    fullName: "Marcus Aurelius",
    username: "stoic_coder",
    friendCode: "LCK-4819",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    xp: 1890,
    level: "Focused",
    streak: 5,
    longestStreak: 14,
    consistencyScore: 78,
    perfectDays: 9,
    totalCompleted: 54,
    weeklyCompletionRate: 80,
    monthlyCompletionRate: 75,
    xpEarnedThisMonth: 750,
    badges: ["first_habit", "code_ninja", "7_day_streak"],
    privacyMode: "friends",
    // Marcus's unique habits
    habits: [
      { name: "Rust Programming", completed: true, status: "completed" },
      { name: "Cold Shower", completed: true, status: "completed" },
      { name: "Gym Workout", completed: false, status: "missed" },
      { name: "Read Stoic Philosophy", completed: true, status: "completed" }
    ],
    proof: {
      habitName: "Rust Programming",
      image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=400",
      caption: "Fixed that memory leak in lock in backend. Let's go! 🦀💻",
      timestamp: "Today, 3:30 PM",
      reactions: ["🎯", "🔥"]
    }
  },
  {
    id: "friend-3",
    fullName: "Sophia Rodriguez",
    username: "sophia_runs",
    friendCode: "LCK-5521",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    xp: 4120,
    level: "Elite",
    streak: 27,
    longestStreak: 45,
    consistencyScore: 98,
    perfectDays: 28,
    totalCompleted: 140,
    weeklyCompletionRate: 99,
    monthlyCompletionRate: 97,
    xpEarnedThisMonth: 1850,
    badges: ["consistency_master", "30_day_streak", "super_habiteer", "challenge_champion"],
    privacyMode: "public",
    // Sophia's unique habits
    habits: [
      { name: "Run 5 Kilometers", completed: true, status: "completed" },
      { name: "Healthy Meal Prep", completed: true, status: "completed" },
      { name: "Duolingo Spanish", completed: true, status: "completed" },
      { name: "Bed by 10:30 PM", completed: true, status: "completed" }
    ],
    proof: {
      habitName: "Run 5 Kilometers",
      image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400",
      caption: "PR'd my 5k speed this morning! Felt amazing! 🏃‍♀️💨",
      timestamp: "Today, 6:00 AM",
      reactions: ["👍", "🔥", "💯", "🎯"]
    }
  }
];

export const INITIAL_FRIEND_REQUESTS = [
  {
    id: "req-1",
    fullName: "Sarah Connor",
    username: "terminator_crusher",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    friendCode: "LCK-9002"
  }
];

export const INITIAL_GROUPS = [
  {
    id: "group-1",
    name: "5 AM Club 🌅",
    description: "Waking up early and owning the morning to get things done.",
    members: ["aditi_locks_in", "emily_glows", "sophia_runs"],
    habits: ["Sleep Early", "Morning Exercise", "No Phone first 30m"],
    weeklyRankings: [
      { username: "sophia_runs", score: 98, xp: 450 },
      { username: "emily_glows", score: 92, xp: 400 },
      { username: "aditi_locks_in", score: 84, xp: 320 }
    ]
  },
  {
    id: "group-2",
    name: "Code & Coffee ☕💻",
    description: "Daily commits, coding practice, and side project building.",
    members: ["aditi_locks_in", "stoic_coder"],
    habits: ["Coding", "Solve LeetCode", "Documentation"],
    weeklyRankings: [
      { username: "aditi_locks_in", score: 95, xp: 380 },
      { username: "stoic_coder", score: 78, xp: 250 }
    ]
  }
];

export const INITIAL_CHALLENGES = [
  {
    id: "challenge-1",
    title: "30-Day Study lock in",
    type: "Group",
    description: "Study or learn something new for at least 1 hour daily.",
    duration: "30 Days",
    daysLeft: 18,
    participants: ["aditi_locks_in", "emily_glows", "stoic_coder"],
    targetProgress: 30, // 30 days
    userProgress: 12,
    image: "📚",
    leaderboard: [
      { username: "emily_glows", progress: 15, rating: "Leader" },
      { username: "aditi_locks_in", progress: 12, rating: "Consistent" },
      { username: "stoic_coder", progress: 9, rating: "Lagging" }
    ]
  },
  {
    id: "challenge-2",
    title: "100-Day Coding Marathon",
    type: "Personal",
    description: "Write clean, meaningful code every single day for 100 days.",
    duration: "100 Days",
    daysLeft: 72,
    participants: ["aditi_locks_in", "stoic_coder"],
    targetProgress: 100,
    userProgress: 28,
    image: "💻"
  },
  {
    id: "challenge-3",
    title: "Hydration Hero Challenge",
    type: "Friend vs Friend",
    description: "Drink at least 3L of water every day for 7 days straight.",
    duration: "7 Days",
    daysLeft: 3,
    participants: ["aditi_locks_in", "emily_glows"],
    targetProgress: 7,
    userProgress: 4,
    image: "💧",
    opponent: {
      username: "emily_glows",
      progress: 5
    }
  }
];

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
    id: "ai-1",
    insight: "Your **Gym Workout** habit is completed 91% of the time. You are highly disciplined in your workouts!",
    type: "positive"
  },
  {
    id: "ai-2",
    insight: "Your most productive day is **Tuesday**. You complete 98% of your scheduled tasks on this day.",
    type: "stat"
  },
  {
    id: "ai-3",
    insight: "Your consistency improved by **14%** this month since joining the *Code & Coffee* accountability group.",
    type: "trend"
  },
  {
    id: "ai-4",
    insight: "You tend to miss **Read 20 Pages** on Fridays. Try setting a reminder 1 hour earlier, or moving reading to the morning.",
    type: "recommendation"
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
