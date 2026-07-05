import React, { useState, useEffect } from 'react';
import { UserProfile, Routine, DailyLog, DayStats, Quest, Achievement, LeaderboardEntry, Challenge, SocialMessage } from './types';
import { 
  DEFAULT_PROFILE, 
  DEFAULT_ROUTINES, 
  DEFAULT_QUESTS, 
  DEFAULT_ACHIEVEMENTS, 
  MOCK_LEADERBOARD, 
  DEFAULT_CHALLENGES, 
  MOCK_CHATS, 
  generateCalendarData 
} from './data/mockData';

// Subcomponents
import LandingPage from './components/LandingPage';
import AuthScreen from './components/AuthScreen';
import GameHUD from './components/GameHUD';
import RoutineTimeline from './components/RoutineTimeline';
import CalendarView from './components/CalendarView';
import PerformanceAnalytics from './components/PerformanceAnalytics';
import AICoach from './components/AICoach';
import QuestRewards from './components/QuestRewards';
import LeaderboardGuilds from './components/LeaderboardGuilds';
import AdminPanel from './components/AdminPanel';

import { Sparkles, Star, Award, Shield, X, RefreshCw } from 'lucide-react';

export default function App() {
  
  // NAVIGATION STAGES: 'landing' | 'auth' | 'console'
  const [stage, setStage] = useState<'landing' | 'auth' | 'console'>('landing');
  const [activeTab, setActiveTab] = useState('routines');

  // APP STATES
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [dailyLogs, setDailyLogs] = useState<Record<string, DailyLog>>({});
  const [calendarData, setCalendarData] = useState<Record<string, DayStats>>({});
  const [quests, setQuests] = useState<Quest[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [chats, setChats] = useState<SocialMessage[]>([]);
  
  // Level Up Modal states
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [oldLevel, setOldLevel] = useState(1);
  const [newLevel, setNewLevel] = useState(2);

  // Initialize all states with mock data for instant premium experience
  useEffect(() => {
    setRoutines(DEFAULT_ROUTINES);
    setQuests(DEFAULT_QUESTS);
    setAchievements(DEFAULT_ACHIEVEMENTS);
    setLeaderboard(MOCK_LEADERBOARD);
    setChallenges(DEFAULT_CHALLENGES);
    setChats(MOCK_CHATS);
    
    // Generate calendar records from July 5th to Dec 10th
    const initialCalendar = generateCalendarData();
    setCalendarData(initialCalendar);
  }, []);

  // Sync simulated profile state when user signs in
  const handleLoginSuccess = (profile: UserProfile) => {
    setUserProfile(profile);
    setStage('console');
    
    // Also inject user into leaderboard if not exists
    const userInLeaderboard = leaderboard.some(e => e.username === profile.username);
    if (!userInLeaderboard) {
      const userEntry: LeaderboardEntry = {
        id: `leader_${Date.now()}`,
        username: profile.username,
        avatarUrl: profile.avatarUrl,
        level: profile.level,
        xp: profile.xp,
        rank: 'Bronze V',
        streak: profile.streak || 0,
        league: profile.currentLeague || 'Bronze',
        school: profile.school,
        country: profile.country,
        xpTotal: profile.xp,
        currentLeague: profile.currentLeague,
        isFriend: false
      };
      setLeaderboard(prev => [userEntry, ...prev]);
    }
  };

  const handleLogout = () => {
    setUserProfile(null);
    setStage('landing');
  };

  // CORE GAME RULES ENGINE: LOG ROUTINES & DISPATCH XP
  const handleLogHabit = (
    routineId: string, 
    status: DailyLog['status'], 
    mood: DailyLog['mood'], 
    energy: number, 
    focus: number, 
    notes: string
  ) => {
    if (!userProfile) return;

    const todayStr = new Date().toISOString().split('T')[0];
    const logId = `${todayStr}-${routineId}`;

    const newLog: DailyLog = {
      id: logId,
      routineId,
      date: todayStr,
      status,
      notes,
      mood,
      energy,
      focus,
      updatedAt: Date.now()
    };

    // Calculate routine rewards
    const targetRoutine = routines.find(r => r.id === routineId);
    if (!targetRoutine) return;

    let xpGained = 20;
    let coinsGained = 10;

    if (targetRoutine.difficulty === 'medium') {
      xpGained = 50;
      coinsGained = 25;
    } else if (targetRoutine.difficulty === 'hard') {
      xpGained = 100;
      coinsGained = 50;
    }

    if (status === 'partial') {
      xpGained = Math.floor(xpGained * 0.5);
      coinsGained = Math.floor(coinsGained * 0.5);
    } else if (status === 'skipped') {
      xpGained = 0;
      coinsGained = 0;
    }

    // Update Logs
    setDailyLogs(prev => ({
      ...prev,
      [logId]: newLog
    }));

    // Update User Profile (XP & leveling algorithm)
    let updatedXp = userProfile.xp + xpGained;
    let updatedCoins = userProfile.coins + coinsGained;
    let currentLvl = userProfile.level;
    let xpNeeded = userProfile.xpNeeded;
    let leveledUp = false;

    if (updatedXp >= xpNeeded) {
      leveledUp = true;
      currentLvl += 1;
      updatedXp = updatedXp - xpNeeded;
      xpNeeded = Math.floor(xpNeeded * 1.5);
      updatedCoins += 100; // Level up coin payload
      
      setOldLevel(userProfile.level);
      setNewLevel(currentLvl);
    }

    // League progress algorithm (Level checkpoint league tiers)
    let updatedLeague = userProfile.currentLeague;
    if (currentLvl >= 15 && currentLvl < 25) {
      updatedLeague = 'SILVER III';
    } else if (currentLvl >= 25 && currentLvl < 50) {
      updatedLeague = 'GOLD V';
    } else if (currentLvl >= 50) {
      updatedLeague = 'RADIANT MASTER';
    }

    // Trigger Notification for gained rewards
    const rewardNotif = {
      id: `reward_${Date.now()}`,
      title: 'XP payload Secured!',
      text: `Completed: "${targetRoutine.title}". +${xpGained} XP | +${coinsGained} Coins added.`,
      time: 'Just Now',
      isUnread: true
    };

    const newProfileState: UserProfile = {
      ...userProfile,
      xp: updatedXp,
      xpNeeded,
      level: currentLvl,
      coins: updatedCoins,
      currentLeague: updatedLeague,
      streak: userProfile.streak + (status === 'complete' ? 1 : 0),
      notifications: [rewardNotif, ...userProfile.notifications]
    };

    setUserProfile(newProfileState);

    // Sync user entry in leaderboards
    setLeaderboard(prev => prev.map(entry => {
      if (entry.username === userProfile.username) {
        return {
          ...entry,
          level: currentLvl,
          xpTotal: entry.xpTotal + xpGained,
          currentLeague: updatedLeague
        };
      }
      return entry;
    }));

    // Trigger level up modal
    if (leveledUp) {
      setShowLevelUp(true);
      // Append level up announcement to notifications
      const lvlNotif = {
        id: `lvl_${Date.now()}`,
        title: 'Level Up Certified!',
        text: `You ascended to Level ${currentLvl}! Check pass rewards.`,
        time: 'Just Now',
        isUnread: true
      };
      setUserProfile(prev => prev ? {
        ...prev,
        notifications: [lvlNotif, ...prev.notifications]
      } : null);
    }

    // Update Day stats inside calendar records
    setCalendarData(prev => {
      const stats = prev[todayStr] || {
        date: todayStr,
        completionRate: 0,
        xpEarned: 0,
        missedHabits: 0,
        perfectDay: false,
        notes: '',
        mood: 'energetic',
        sleepHours: 7.5
      };

      const updatedRate = Math.min(100, stats.completionRate + 25);
      const isPerfect = updatedRate >= 100;

      return {
        ...prev,
        [todayStr]: {
          ...stats,
          completionRate: updatedRate,
          xpEarned: stats.xpEarned + xpGained,
          perfectDay: isPerfect
        }
      };
    });

    // Update quest progress logs (e.g. Complete 3 Daily Routines)
    setQuests(prev => prev.map(q => {
      if (q.tier === 'daily' && q.title.includes('Routines')) {
        return { ...q, progress: Math.min(q.target, q.progress + 1) };
      }
      if (targetRoutine.category === 'Mind' && q.title.includes('Mind')) {
        return { ...q, progress: Math.min(q.target, q.progress + 1) };
      }
      return q;
    }));

    // Unlock achievements checks
    setAchievements(prev => prev.map(ach => {
      if (ach.title.includes('Recruit') && currentLvl >= 10) {
        return { ...ach, isUnlocked: true };
      }
      if (ach.title.includes('Conqueror') && currentLvl >= 50) {
        return { ...ach, isUnlocked: true };
      }
      return ach;
    }));
  };

  // QUEST REWARDS REDEMPTION
  const handleClaimQuestReward = (questId: string) => {
    if (!userProfile) return;
    
    const targetQuest = quests.find(q => q.id === questId);
    if (!targetQuest) return;

    const claimedNotif = {
      id: `quest_${Date.now()}`,
      title: 'Quest Rewards Transferred!',
      text: `Claimed: "${targetQuest.title}". +${targetQuest.coinReward} Coins | +${targetQuest.xpReward} XP.`,
      time: 'Just Now',
      isUnread: true
    };

    setUserProfile({
      ...userProfile,
      coins: userProfile.coins + targetQuest.coinReward,
      xp: userProfile.xp + targetQuest.xpReward,
      notifications: [claimedNotif, ...userProfile.notifications]
    });

    setQuests(prev => prev.map(q => q.id === questId ? { ...q, isClaimed: true } : q));
  };

  // WHEEL SPIN COIN DEBIT & REDEMPTION
  const handleSpinLuckyWheel = () => {
    if (!userProfile) return;
    setUserProfile(prev => prev ? {
      ...prev,
      coins: Math.max(0, prev.coins - 100)
    } : null);
  };

  // CHEST DECRYPT DEBIT & BADGES
  const handleOpenMysteryChest = (tier: 'bronze' | 'silver' | 'gold') => {
    if (!userProfile) return;
    const cost = tier === 'gold' ? 300 : (tier === 'silver' ? 150 : 50);
    setUserProfile(prev => prev ? {
      ...prev,
      diamonds: Math.max(0, prev.diamonds - cost)
    } : null);
  };

  // ROUTINES CRUD
  const handleAddRoutine = (data: Omit<Routine, 'id'>) => {
    const newR: Routine = {
      ...data,
      id: `routine_${Date.now()}`
    };
    setRoutines(prev => [...prev, newR]);
  };

  const handleEditRoutine = (id: string, updated: Partial<Routine>) => {
    setRoutines(prev => prev.map(r => r.id === id ? { ...r, ...updated } : r));
  };

  const handleDeleteRoutine = (id: string) => {
    setRoutines(prev => prev.filter(r => r.id !== id));
  };

  // COMPETITIONS JOIN
  const handleJoinChallenge = (challengeId: string) => {
    if (!userProfile) return;
    setChallenges(prev => prev.map(c => {
      if (c.id === challengeId) {
        return {
          ...c,
          participants: [...c.participants, userProfile.username]
        };
      }
      return c;
    }));
    
    const chalNotif = {
      id: `chal_${Date.now()}`,
      title: 'Challenge Synchronized!',
      text: 'You entered the regional competition. Progress metrics are active.',
      time: 'Just Now',
      isUnread: true
    };
    setUserProfile({
      ...userProfile,
      notifications: [chalNotif, ...userProfile.notifications]
    });
  };

  // GLOBAL SOCIAL CHATS TRANSMISSION
  const handleSendChatMessage = (text: string) => {
    if (!userProfile) return;
    const newMsg: SocialMessage = {
      id: `chat_${Date.now()}`,
      senderName: userProfile.username,
      senderAvatar: userProfile.avatarUrl,
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'chat',
      sender: userProfile.username,
      avatarUrl: userProfile.avatarUrl,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChats(prev => [newMsg, ...prev]);
  };

  // CHEER TEAMMATES
  const handleCheerFriend = (friendId: string) => {
    if (!userProfile) return;
    alert(`Transmission complete! Centered +5 XP Cheer payload to ${friendId}.`);
    
    // Also reward user some coins for social actions
    setUserProfile({
      ...userProfile,
      coins: userProfile.coins + 5
    });
  };

  // CALENDAR UPDATE JOURNAL LOG
  const handleUpdateDayStats = (date: string, stats: Partial<DayStats>) => {
    setCalendarData(prev => {
      const existing = prev[date] || {
        date,
        completionRate: 0,
        xpEarned: 0,
        missedHabits: 0,
        perfectDay: false,
        notes: '',
        mood: 'neutral',
        sleepHours: 7.0
      };

      return {
        ...prev,
        [date]: {
          ...existing,
          ...stats
        }
      };
    });
  };

  // ADMIN OVERRIDE HOOKS
  const handleAdminAddChallenge = (chalData: Omit<Challenge, 'id' | 'progress' | 'participants'>) => {
    const newC: Challenge = {
      ...chalData,
      id: `challenge_${Date.now()}`,
      progress: 0,
      participants: []
    };
    setChallenges(prev => [newC, ...prev]);
  };

  const handleAdminXPUpdate = (username: string, amount: number) => {
    setLeaderboard(prev => prev.map(entry => {
      if (entry.username === username) {
        return {
          ...entry,
          xpTotal: entry.xpTotal + amount
        };
      }
      return entry;
    }));

    if (userProfile && username === userProfile.username) {
      setUserProfile({
        ...userProfile,
        xp: userProfile.xp + amount
      });
    }
  };

  const handleBroadcastAnnouncement = (text: string) => {
    const systemNotif = {
      id: `broadcast_${Date.now()}`,
      title: 'Guild Broadcast!',
      text,
      time: 'Just Now',
      isUnread: true
    };
    if (userProfile) {
      setUserProfile({
        ...userProfile,
        notifications: [systemNotif, ...userProfile.notifications]
      });
    }
  };

  const handleClearNotifications = () => {
    if (!userProfile) return;
    setUserProfile({
      ...userProfile,
      notifications: []
    });
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-gray-100 font-sans selection:bg-emerald-500 selection:text-black">
      
      {/* 1. LANDING STAGE */}
      {stage === 'landing' && (
        <LandingPage onStart={() => setStage('auth')} />
      )}

      {/* 2. AUTHENTICATION STAGE */}
      {stage === 'auth' && (
        <AuthScreen onLoginSuccess={handleLoginSuccess} />
      )}

      {/* 3. CORE APPLICATION HUD OVERLAY */}
      {stage === 'console' && userProfile && (
        <div className="relative min-h-screen bg-[#09090B] overflow-x-hidden">
          
          {/* Background Atmosphere */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]"></div>
            <div className="absolute top-[20%] right-[15%] w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px]"></div>
          </div>

          <div className="relative z-10">
            {/* THE HUD TOP NAV BAR */}
            <GameHUD 
              profile={userProfile}
              onLogout={handleLogout}
              onClearNotifications={handleClearNotifications}
              notifications={userProfile.notifications}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />

            {/* MAIN PAGE LAYOUT GRID */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 pb-20 relative z-10">
            
            {activeTab === 'routines' && (
              <RoutineTimeline 
                routines={routines}
                dailyLogs={dailyLogs}
                onLogHabit={handleLogHabit}
                onAddRoutine={handleAddRoutine}
                onEditRoutine={handleEditRoutine}
                onDeleteRoutine={handleDeleteRoutine}
              />
            )}

            {activeTab === 'calendar' && (
              <CalendarView 
                calendarData={calendarData}
                onUpdateDayStats={handleUpdateDayStats}
              />
            )}

            {activeTab === 'rewards' && (
              <QuestRewards 
                quests={quests}
                achievements={achievements}
                userProfile={userProfile}
                onClaimQuestReward={handleClaimQuestReward}
                onSpinLuckyWheel={handleSpinLuckyWheel}
                onOpenMysteryChest={handleOpenMysteryChest}
              />
            )}

            {activeTab === 'analytics' && (
              <PerformanceAnalytics 
                routines={routines}
                dailyLogs={dailyLogs}
              />
            )}

            {activeTab === 'ai-coach' && (
              <AICoach 
                routines={routines}
                dailyLogs={dailyLogs}
              />
            )}

            {activeTab === 'guilds' && (
              <LeaderboardGuilds 
                leaderboard={leaderboard}
                challenges={challenges}
                chats={chats}
                userProfile={userProfile}
                onJoinChallenge={handleJoinChallenge}
                onSendChatMessage={handleSendChatMessage}
                onCheerFriend={handleCheerFriend}
              />
            )}

            {activeTab === 'admin' && (
              <AdminPanel 
                userProfile={userProfile}
                challenges={challenges}
                leaderboard={leaderboard}
                onAddChallenge={handleAdminAddChallenge}
                onUpdateLeaderboardXP={handleAdminXPUpdate}
                onBroadcastAnnouncement={handleBroadcastAnnouncement}
              />
            )}

          </main>

          {/* LEVEL UP MODAL */}
          {showLevelUp && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-md">
              <div className="w-full max-w-sm bg-[#111827] border-2 border-yellow-500 rounded-3xl p-6 text-center space-y-4 shadow-[0_0_35px_rgba(234,179,8,0.3)] relative">
                
                <button 
                  onClick={() => setShowLevelUp(false)}
                  className="absolute top-4 right-4 p-1 bg-[#09090B] border border-gray-800 text-gray-400 hover:text-white rounded-lg transition"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 to-amber-500 flex items-center justify-center mx-auto text-3xl font-black text-black shadow-[0_0_20px_rgba(234,179,8,0.5)] animate-bounce">
                  🏆
                </div>

                <div className="space-y-1">
                  <span className="font-mono text-xs text-yellow-400 font-extrabold uppercase tracking-widest">[ LEVEL UP CERTIFIED ]</span>
                  <h3 className="text-xl font-sans font-black text-white">HERO ASCENSION SECURED</h3>
                </div>

                <p className="text-gray-400 font-mono text-xs leading-relaxed">
                  Congratulations, warrior! Your consistency has unlocked a higher tier within the system. You progressed from **Level {oldLevel}** to **Level {newLevel}**!
                </p>

                <div className="p-3 bg-[#09090B] border border-gray-800 rounded-xl font-mono text-xs text-yellow-400 font-bold">
                  🎁 BONUS CLAIMED: +100 Coins Payload
                </div>

                <button
                  onClick={() => setShowLevelUp(false)}
                  className="w-full py-2.5 bg-yellow-500 hover:bg-yellow-400 text-black font-mono font-black text-xs uppercase tracking-widest rounded-xl transition cursor-pointer shadow-lg shadow-yellow-500/20"
                >
                  DISMISS AND GRIND
                </button>

              </div>
            </div>
          )}

          </div> {/* closing relative z-10 */}
        </div>
      )}

    </div>
  );
}
