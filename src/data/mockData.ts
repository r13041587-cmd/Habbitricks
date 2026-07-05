import { Routine, Quest, Achievement, LeaderboardEntry, Challenge, UserProfile, DayStats, SocialMessage } from '../types';

export const DEFAULT_PROFILE: UserProfile = {
  id: 'user_1',
  username: 'ApexShadow',
  email: 'r13041587@gmail.com',
  avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
  profileFrame: 'bronze',
  bio: 'Aspiration: Master of AI and Quantum Mechanics. grinding 24/7.',
  country: 'India',
  school: 'IIT Bombay',
  level: 1,
  xp: 0,
  xpNeeded: 1000,
  coins: 0,
  diamonds: 0,
  longestStreak: 0,
  currentStreak: 0,
  streak: 0,
  totalHabitsCompleted: 0,
  weeklyCompletion: 0,
  monthlyCompletion: 0,
  unlockedBadges: [],
  unlockedTitles: ['Student'],
  selectedTitle: 'Student',
  friendsCount: 18,
  followersCount: 145,
  followingCount: 92,
  currentLeague: 'BRONZE V',
  notifications: []
};

export const DEFAULT_ROUTINES: Routine[] = [
  {
    id: 'wake_up',
    title: 'Wake Up & Hydrate',
    description: 'Rise early, drink 500ml of water, do light stretching.',
    time: '05:00',
    category: 'Health',
    difficulty: 'easy',
    priority: 'high',
    reminder: true,
    repeat: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    color: '#10B981', // Emerald Green
    icon: 'Sun',
    duration: 15,
    target: '1 glass of water'
  },
  {
    id: 'study_1',
    title: 'Study Block 1: Deep Work',
    description: 'High-focus brain tasks. No phone, full attention.',
    time: '05:15',
    category: 'Mind',
    difficulty: 'hard',
    priority: 'high',
    reminder: true,
    repeat: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    color: '#3B82F6', // Neon Blue
    icon: 'Brain',
    duration: 90,
    target: '90 mins focused'
  },
  {
    id: 'workout',
    title: 'Functional Hypertrophy',
    description: 'Core training + bodyweight pull-ups, push-ups and squats.',
    time: '17:00',
    category: 'Health',
    difficulty: 'medium',
    priority: 'medium',
    reminder: false,
    repeat: ['Mon', 'Wed', 'Fri'],
    color: '#F59E0B', // Bright Gold/Orange
    icon: 'Dumbbell',
    duration: 45,
    target: 'Workout finished'
  },
  {
    id: 'wind_down',
    title: 'Night Meditation & Log',
    description: 'No screens, reflect on daily analytics, record mood.',
    time: '21:30',
    category: 'Routine',
    difficulty: 'easy',
    priority: 'low',
    reminder: true,
    repeat: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    color: '#8B5CF6', // Royal Purple
    icon: 'Moon',
    duration: 15,
    target: 'Logged stats'
  }
];

export const DEFAULT_QUESTS: Quest[] = [
  {
    id: 'q1',
    title: 'Check-in 3 Daily Routines',
    type: 'daily',
    progress: 1,
    target: 3,
    xpReward: 150,
    coinReward: 50,
    diamondReward: 2,
    completed: false,
    claimed: false,
    tier: 'daily',
    isClaimed: false,
    description: 'Complete and check off 3 routine habits today to claim standard gold bonus.'
  },
  {
    id: 'q2',
    title: 'Activate Mind Category Habit',
    type: 'daily',
    progress: 0,
    target: 1,
    xpReward: 100,
    coinReward: 30,
    diamondReward: 1,
    completed: false,
    claimed: false,
    tier: 'daily',
    isClaimed: false,
    description: 'Perform any focus block under the Mind category.'
  },
  {
    id: 'q3',
    title: 'Consistency King Challenge',
    type: 'weekly',
    progress: 4,
    target: 7,
    xpReward: 600,
    coinReward: 200,
    diamondReward: 8,
    completed: false,
    claimed: false,
    tier: 'weekly',
    isClaimed: false,
    description: 'Log completion rates above 80% for 7 consecutive days.'
  },
  {
    id: 'q4',
    title: 'Radiant Marathon Session',
    type: 'monthly',
    progress: 12,
    target: 20,
    xpReward: 2500,
    coinReward: 800,
    diamondReward: 30,
    completed: false,
    claimed: false,
    tier: 'monthly',
    isClaimed: false,
    description: 'Complete 20 hard difficulty study or work blocks this month.'
  }
];

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'Genesis Blueprint',
    description: 'Register account on Habitverse portal.',
    icon: 'Fingerprint',
    difficulty: 'bronze',
    unlocked: true,
    isUnlocked: true
  },
  {
    id: 'a2',
    title: 'Atomic Habit Streak',
    description: 'Acquire a streak count of 10 consecutive perfect days.',
    icon: 'Flame',
    difficulty: 'silver',
    unlocked: true,
    isUnlocked: true
  },
  {
    id: 'a3',
    title: 'Recruit Warrior Class',
    description: 'Reach Hero Level 10.',
    icon: 'ShieldAlert',
    difficulty: 'silver',
    unlocked: false,
    isUnlocked: false
  },
  {
    id: 'a4',
    title: 'Elite Scholar Guild Member',
    description: 'Acclimatize 50 Focus blocks in Mind category.',
    icon: 'BookOpen',
    difficulty: 'gold',
    unlocked: false,
    isUnlocked: false
  },
  {
    id: 'a5',
    title: 'Legendary Focus',
    description: 'Attain average energy and focus score above 4.5 for 2 weeks.',
    icon: 'Target',
    difficulty: 'platinum',
    unlocked: false,
    isUnlocked: false
  }
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  {
    id: 'l1',
    username: 'ZeusFighter',
    avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80',
    level: 42,
    xp: 98450,
    rank: 'Grandmaster II',
    streak: 84,
    league: 'Grandmaster',
    school: 'IIT Delhi',
    country: 'India',
    xpTotal: 98450,
    currentLeague: 'Grandmaster',
    isFriend: false
  },
  {
    id: 'l2',
    username: 'CodeSlayer',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
    level: 35,
    xp: 75200,
    rank: 'Master III',
    streak: 41,
    league: 'Master',
    school: 'Stanford University',
    country: 'USA',
    xpTotal: 75200,
    currentLeague: 'Master',
    isFriend: false
  },
  {
    id: 'l3',
    username: 'QuantumGrind',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
    level: 28,
    xp: 54100,
    rank: 'Platinum V',
    streak: 30,
    league: 'Platinum',
    school: 'IIT Bombay',
    country: 'India',
    xpTotal: 54100,
    currentLeague: 'Platinum',
    isFriend: false
  },
  {
    id: 'user_1',
    username: 'ApexShadow',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
    level: 1,
    xp: 0,
    rank: 'Bronze V',
    streak: 0,
    league: 'Bronze',
    school: 'IIT Bombay',
    country: 'India',
    xpTotal: 0,
    currentLeague: 'Bronze',
    isFriend: false
  },
  {
    id: 'l4',
    username: 'HydraPulse',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80',
    level: 7,
    xp: 18500,
    rank: 'Bronze IV',
    streak: 9,
    league: 'Bronze',
    school: 'BITS Pilani',
    country: 'India',
    xpTotal: 18500,
    currentLeague: 'Bronze',
    isFriend: false
  },
  {
    id: 'l5',
    username: 'SleepIsForWeak',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80',
    level: 5,
    xp: 12300,
    rank: 'Bronze I',
    streak: 4,
    league: 'Bronze',
    school: 'IIT Madras',
    country: 'India',
    xpTotal: 12300,
    currentLeague: 'Bronze',
    isFriend: false
  }
];

export const DEFAULT_CHALLENGES: Challenge[] = [
  {
    id: 'ch_1',
    title: 'No Zero Day Sprint',
    description: 'Complete at least 5 routine items every day. No exceptions allowed.',
    category: 'Discipline',
    participantCount: 4250,
    progress: 5,
    target: 7,
    xpReward: 500,
    coinReward: 150,
    diamondReward: 10,
    daysRemaining: 2,
    active: true,
    rewardCoins: 150,
    rewardDiamonds: 10,
    duration: 7,
    participants: []
  },
  {
    id: 'ch_2',
    title: '30-Day Morning Grind',
    description: 'Check off Wake Up & Study Block 1 before 6:00 AM every single morning.',
    category: 'Early Bird',
    participantCount: 1890,
    progress: 12,
    target: 30,
    xpReward: 3000,
    coinReward: 1000,
    diamondReward: 50,
    daysRemaining: 18,
    active: true,
    rewardCoins: 1000,
    rewardDiamonds: 50,
    duration: 30,
    participants: []
  },
  {
    id: 'ch_3',
    title: 'Hydration Overlord',
    description: 'Log your hydration quest 15 times this month for the hydro crown title.',
    category: 'Health',
    participantCount: 9400,
    progress: 8,
    target: 15,
    xpReward: 400,
    coinReward: 100,
    diamondReward: 5,
    daysRemaining: 20,
    active: false,
    rewardCoins: 100,
    rewardDiamonds: 5,
    duration: 15,
    participants: []
  },
  {
    id: 'ch_4',
    title: 'Exam Season Overdrive',
    description: 'Record over 10 hours of study blocks in a single week.',
    category: 'Focus',
    participantCount: 3410,
    progress: 0,
    target: 1,
    xpReward: 800,
    coinReward: 250,
    diamondReward: 15,
    daysRemaining: 5,
    active: false,
    rewardCoins: 250,
    rewardDiamonds: 15,
    duration: 7,
    participants: []
  }
];

export const generateCalendarData = (): Record<string, DayStats> => {
  const data: Record<string, DayStats> = {};
  
  const baseDate = new Date('2026-07-05');
  
  for (let i = 15; i > 0; i--) {
    const d = new Date(baseDate);
    d.setDate(baseDate.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    
    const rate = Math.floor(65 + Math.random() * 35);
    data[dateStr] = {
      date: dateStr,
      completionRate: rate,
      xpEarned: rate * 3 + 50,
      missedHabits: Math.floor(Math.random() * 3),
      perfectDay: rate === 100,
      notes: rate > 90 ? 'Incredible focus today, finished everything.' : 'Missed wind down, but core blocks solid.',
      mood: rate > 85 ? 'energetic' : (rate > 70 ? 'happy' : 'neutral'),
      sleepHours: 6.5 + Math.random() * 1.5
    };
  }
  
  data['2026-07-05'] = {
    date: '2026-07-05',
    completionRate: 40,
    xpEarned: 180,
    missedHabits: 0,
    perfectDay: false,
    notes: 'Starting today strongly.',
    mood: 'energetic',
    sleepHours: 7.0
  };
  
  return data;
};

export const MOCK_CHATS: SocialMessage[] = [
  {
    id: 'm1',
    senderName: 'System Bot',
    senderAvatar: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=80&h=80&q=80',
    content: '👑 Season 3 Championship begins tomorrow! Climb the leagues to claim the Elite Title and Neon Frame.',
    timestamp: '08:00 AM',
    type: 'system',
    sender: 'System Bot',
    avatarUrl: 'https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=80&h=80&q=80',
    text: '👑 Season 3 Championship begins tomorrow! Climb the leagues to claim the Elite Title and Neon Frame.',
    time: '08:00 AM'
  },
  {
    id: 'm2',
    senderName: 'CodeSlayer',
    senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
    content: 'Who is ready for the No Zero Day Sprint starting in 2 hours? Let\'s see who maintains the highest streak!',
    timestamp: '08:15 AM',
    type: 'chat',
    sender: 'CodeSlayer',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
    text: 'Who is ready for the No Zero Day Sprint starting in 2 hours? Let\'s see who maintains the highest streak!',
    time: '08:15 AM'
  },
  {
    id: 'm3',
    senderName: 'ZeusFighter',
    senderAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80',
    content: '⚡ ZeusFighter cheered your 12-day streak! Keep grinding, Warrior!',
    timestamp: '08:20 AM',
    type: 'cheer',
    sender: 'ZeusFighter',
    avatarUrl: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80',
    text: '⚡ ZeusFighter cheered your 12-day streak! Keep grinding, Warrior!',
    time: '08:20 AM'
  },
  {
    id: 'm4',
    senderName: 'QuantumGrind',
    senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
    content: '🎯 QuantumGrind challenged you to a 24-hour Study Marathon! (Target: 6 hours Study Blocks)',
    timestamp: '08:25 AM',
    type: 'challenge',
    sender: 'QuantumGrind',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
    text: '🎯 QuantumGrind challenged you to a 24-hour Study Marathon! (Target: 6 hours Study Blocks)',
    time: '08:25 AM'
  }
];
