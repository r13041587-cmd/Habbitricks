import React, { useState } from 'react';
import { Sparkles, Trophy, Flame, Bell, Shield, Coins, Gift, Menu, X, LogOut, ChevronRight } from 'lucide-react';
import { UserProfile } from '../types';
import { sound } from '../utils/audio';

interface GameHUDProps {
  profile: UserProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  notifications: Array<{ id: string; text: string; time: string; read: boolean }>;
  onClearNotifications: () => void;
}

export default function GameHUD({
  profile,
  activeTab,
  setActiveTab,
  onLogout,
  notifications,
  onClearNotifications
}: GameHUDProps) {
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  
  // Calculate percentage XP progress
  const xpPercent = Math.min(100, Math.floor((profile.xp / profile.xpNeeded) * 100));
  
  // Get Rank/League Styling
  const getLeagueColor = (league: string) => {
    switch(league.toLowerCase()) {
      case 'bronze': return 'from-amber-600 via-amber-700 to-amber-900 border-amber-500 shadow-amber-950/40 text-amber-300';
      case 'silver': return 'from-slate-400 via-slate-500 to-slate-600 border-slate-300 shadow-slate-500/20 text-slate-100';
      case 'gold': return 'from-yellow-400 via-yellow-500 to-amber-600 border-yellow-300 shadow-yellow-500/20 text-yellow-100';
      case 'platinum': return 'from-teal-400 via-cyan-500 to-blue-600 border-teal-300 shadow-teal-500/20 text-teal-100';
      case 'diamond': return 'from-sky-400 via-indigo-500 to-purple-600 border-sky-300 shadow-sky-500/20 text-sky-100';
      case 'master': return 'from-purple-500 via-purple-600 to-fuchsia-700 border-purple-400 shadow-purple-600/30 text-purple-200';
      case 'grandmaster': return 'from-fuchsia-500 via-pink-600 to-rose-700 border-fuchsia-400 shadow-fuchsia-500/30 text-pink-100';
      case 'mythic': return 'from-red-500 via-rose-600 to-purple-700 border-red-400 shadow-red-500/30 text-rose-100';
      default: return 'from-emerald-400 via-teal-500 to-blue-600 border-emerald-300 shadow-emerald-500/20 text-emerald-100';
    }
  };

  const getProfileRankTitle = (lvl: number) => {
    if (lvl >= 100) return 'Mythic';
    if (lvl >= 75) return 'Legend';
    if (lvl >= 50) return 'Master';
    if (lvl >= 25) return 'Elite';
    if (lvl >= 10) return 'Warrior';
    return 'Student';
  };

  const menuItems = [
    { id: 'routines', label: 'Routines', icon: Sparkles },
    { id: 'calendar', label: 'Starmap', icon: Trophy },
    { id: 'rewards', label: 'Rewards', icon: Gift },
    { id: 'analytics', label: 'HUD Matrix', icon: Shield },
    { id: 'ai-coach', label: 'AI Oracle', icon: Flame },
    { id: 'guilds', label: 'Guilds', icon: Trophy },
    { id: 'admin', label: 'Control Deck', icon: Shield }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/5 px-4 py-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* LOGO & HERO STATUS */}
        <div className="w-full md:w-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative group cursor-pointer flex flex-col text-left" onClick={() => { sound.playClick(); setActiveTab('routines'); }}>
              <span className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 uppercase italic font-display">
                HABITVERSE
              </span>
              <span className="text-[9px] uppercase tracking-[0.32em] text-white/40 font-bold -mt-1">
                Level Up Your Real Life
              </span>
            </div>
            
            <div className="h-8 w-[1px] bg-white/10 mx-1 hidden sm:block"></div>

            {/* STREAK */}
            <div className="flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/30 px-3 py-1 rounded-full text-orange-400 font-mono text-[10px] font-bold tracking-wider shadow-[0_0_12px_rgba(249,115,22,0.15)] animate-pulse">
              <Flame className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
              <span>{profile.currentStreak}D STREAK 🔥</span>
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button 
              onClick={() => { sound.playClick(); setShowNotifMenu(!showNotifMenu); }}
              className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-gray-300 relative"
            >
              <Bell className="w-5 h-5" />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>
              )}
            </button>
            <button 
              onClick={() => { sound.playClick(); setShowMobileMenu(!showMobileMenu); }}
              className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-gray-300"
            >
              {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* HERO CORE LEVEL & COINS HUD */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 md:gap-4 w-full md:w-auto">
          
          {/* LEVEL BAR */}
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-xl min-w-[200px] sm:min-w-[240px]">
            <div className="relative flex-shrink-0 flex items-center justify-center px-2 py-0.5 bg-blue-500/20 border border-blue-400/30 rounded-md font-mono text-[10px] font-bold text-blue-400">
              Lvl {profile.level}
            </div>
            <div className="flex-grow text-left">
              <div className="flex items-center justify-between text-[10px] font-mono text-white/60 mb-1">
                <span>{getProfileRankTitle(profile.level)}</span>
                <span>{profile.xp}/{profile.xpNeeded} XP</span>
              </div>
              <div className="relative w-full h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <div 
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                  style={{ width: `${xpPercent}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* GAME CURRENCY */}
          <div className="flex items-center gap-2">
            {/* COINS */}
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <div className="w-3.5 h-3.5 bg-yellow-500 rounded-full shadow-[0_0_8px_rgba(234,179,8,0.4)]"></div>
              <span className="text-xs font-mono font-bold text-white">{profile.coins}</span>
            </div>

            {/* DIAMONDS */}
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <div className="w-3.5 h-3.5 bg-blue-400 rotate-45 shadow-[0_0_8px_rgba(96,165,250,0.4)]"></div>
              <span className="text-xs font-mono font-bold text-white">{profile.diamonds}</span>
            </div>

            {/* LEAGUE BADGE */}
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border bg-gradient-to-r ${getLeagueColor(profile.currentLeague)} font-mono text-[10px] font-extrabold uppercase shadow-lg select-none`}>
              <Trophy className="w-3 h-3 fill-current text-current" />
              <span>{profile.currentLeague}</span>
            </div>
          </div>

          {/* NOTIFICATION BELL & LOGOUT */}
          <div className="hidden md:flex items-center gap-2">
            <div className="relative">
              <button 
                onClick={() => { sound.playClick(); setShowNotifMenu(!showNotifMenu); }}
                className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 transition cursor-pointer relative animate-none"
              >
                <Bell className="w-4 h-4" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>
                )}
              </button>

              {/* Notification dropdown */}
              {showNotifMenu && (
                <div className="absolute right-0 mt-2.5 w-72 bg-[#09090B] border border-white/10 rounded-xl shadow-2xl p-4 z-50">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
                    <span className="font-mono text-xs text-white/80 font-bold">EVENT LOG</span>
                    <button 
                      onClick={() => {
                        sound.playClick();
                        onClearNotifications();
                        setShowNotifMenu(false);
                      }}
                      className="text-[10px] text-rose-400 hover:text-rose-300 font-mono underline"
                    >
                      Clear All
                    </button>
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                    {notifications.length === 0 ? (
                      <div className="text-[10px] text-gray-500 font-mono text-center py-4">
                        NO UNREAD TELEMETRY
                      </div>
                    ) : (
                      notifications.map(notif => (
                        <div key={notif.id} className="p-2 bg-white/5 border border-white/5 rounded-lg text-[10px] font-mono leading-relaxed text-gray-300 hover:border-white/10 transition text-left">
                          <p>{notif.text}</p>
                          <span className="text-gray-500 block text-right mt-1 text-[9px]">{notif.time}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => { sound.playClick(); onLogout(); }}
              className="p-2 bg-white/5 hover:bg-rose-950/20 hover:border-rose-800/50 border border-white/10 rounded-lg text-gray-400 hover:text-rose-400 transition cursor-pointer"
              title="Logout Hero"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* DESKTOP DESCRIPTIVE NAVIGATION HEADER */}
      <div className="hidden md:flex max-w-7xl mx-auto items-center justify-center gap-1.5 mt-3 pt-3 border-t border-white/5 font-mono text-[10px] font-bold tracking-wider">
        {menuItems.map(item => {
          const Icon = item.icon;
          const isSelected = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => { sound.playAction(); setActiveTab(item.id); }}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl border transition-all cursor-pointer select-none uppercase ${
                isSelected 
                  ? 'bg-blue-600 border-blue-500/40 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] font-black' 
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-white/40'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* MOBILE EXPANDED MENU */}
      {showMobileMenu && (
        <div className="md:hidden mt-3 bg-[#111827] border border-gray-800 rounded-2xl p-4 space-y-2 shadow-2xl">
          <div className="grid grid-cols-2 gap-2">
            {menuItems.map(item => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    sound.playAction();
                    setActiveTab(item.id);
                    setShowMobileMenu(false);
                  }}
                  className={`flex items-center justify-between p-2.5 rounded-xl border font-mono text-xs uppercase text-left transition ${
                    isSelected 
                      ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                      : 'bg-[#09090B] border-gray-800 text-gray-400'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 opacity-55" />
                </button>
              );
            })}
          </div>
          <button 
            onClick={() => {
              sound.playClick();
              onLogout();
              setShowMobileMenu(false);
            }}
            className="w-full flex items-center justify-center gap-2 p-2.5 bg-rose-950/20 hover:bg-rose-950/40 border border-rose-900/50 rounded-xl text-rose-400 text-xs font-mono font-bold uppercase transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out Hero</span>
          </button>
        </div>
      )}
    </nav>
  );
}
