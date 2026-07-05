export interface UserProfile {
  id: string;
  username: string;
  email: string;
  avatarUrl: string;
  profileFrame: string; // 'none' | 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond' | 'master' | 'legend' | 'mythic' | 'radiant'
  bio: string;
  country: string;
  school: string;
  level: number;
  xp: number;
  xpNeeded: number;
  coins: number;
  diamonds: number;
  longestStreak: number;
  currentStreak: number;
  streak: number; // compatible alias
  totalHabitsCompleted: number;
  weeklyCompletion: number; // percentage
  monthlyCompletion: number; // percentage
  unlockedBadges: string[];
  unlockedTitles: string[];
  selectedTitle: string;
  friendsCount: number;
  followersCount: number;
  followingCount: number;
  currentLeague: string; // compatible alias
  notifications: any[]; // compatible notification center
}

export interface Routine {
  id: string;
  title: string;
  description: string;
  time: string; // "HH:MM"
  category: 'Health' | 'Mind' | 'Work' | 'Social' | 'Routine';
  difficulty: 'easy' | 'medium' | 'hard';
  priority: 'low' | 'medium' | 'high';
  reminder: boolean;
  repeat: string[]; // ['Mon', 'Tue', etc.]
  color: string; // hex or tailwind color name
  icon: string; // Lucide icon name
  duration: number; // minutes
  target: string; // e.g. "1 session"
  isArchived?: boolean;
}

export interface DailyLog {
  id: string; // date-routineId
  date: string; // YYYY-MM-DD
  routineId: string;
  status: 'complete' | 'incomplete' | 'skipped' | 'late' | 'partial';
  notes: string;
  mood: 'happy' | 'neutral' | 'sad' | 'energetic' | 'tired' | '';
  energy: number; // 1-5
  focus: number; // 1-5
  updatedAt: number;
}

export interface DayStats {
  date: string; // YYYY-MM-DD
  completionRate: number;
  xpEarned: number;
  missedHabits: number;
  perfectDay: boolean;
  notes: string;
  mood: 'happy' | 'neutral' | 'sad' | 'energetic' | 'tired' | '';
  sleepHours: number;
}

export interface Quest {
  id: string;
  title: string;
  type: 'daily' | 'weekly' | 'monthly';
  progress: number;
  target: number;
  xpReward: number;
  coinReward: number;
  diamondReward: number;
  completed: boolean;
  claimed: boolean;
  tier?: string; // compatible alias
  isClaimed?: boolean; // compatible alias
  description?: string; // compatible description
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  badgeUrl?: string;
  difficulty: 'bronze' | 'silver' | 'gold' | 'platinum';
  unlocked: boolean;
  isUnlocked?: boolean; // compatible alias
  unlockedAt?: string;
  xpReward?: number; // compatible reward
}

export interface LeaderboardEntry {
  id: string;
  username: string;
  avatarUrl: string;
  level: number;
  xp: number;
  rank: string;
  streak: number;
  league: string;
  school?: string;
  country: string;
  xpTotal: number; // compatible alias
  currentLeague: string; // compatible alias
  isFriend?: boolean; // compatible indicator
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: string;
  participantCount: number;
  progress: number;
  target: number;
  xpReward: number;
  coinReward: number;
  diamondReward: number;
  daysRemaining: number;
  active: boolean;
  rewardCoins?: number; // compatible alias
  rewardDiamonds?: number; // compatible alias
  duration?: number; // compatible alias
  participants: string[]; // compatible list of usernames
}

export interface SocialMessage {
  id: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  type: 'chat' | 'system' | 'cheer' | 'challenge';
  sender?: string; // compatible alias
  avatarUrl?: string; // compatible alias
  text?: string; // compatible alias
  time?: string; // compatible alias
}
