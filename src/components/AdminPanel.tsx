import React, { useState } from 'react';
import { Shield, Users, Trophy, Bell, Coins, Award, Sparkles, Plus, Trash2, Edit3, Save, CheckCircle } from 'lucide-react';
import { UserProfile, Challenge, LeaderboardEntry } from '../types';

interface AdminPanelProps {
  userProfile: UserProfile;
  challenges: Challenge[];
  leaderboard: LeaderboardEntry[];
  onAddChallenge: (chal: any) => void;
  onUpdateLeaderboardXP: (username: string, amount: number) => void;
  onBroadcastAnnouncement: (text: string) => void;
}

export default function AdminPanel({
  userProfile,
  challenges,
  leaderboard,
  onAddChallenge,
  onUpdateLeaderboardXP,
  onBroadcastAnnouncement
}: AdminPanelProps) {
  
  // Admin Tabs: 'users', 'challenges', 'broadcaster', 'economy'
  const [activeAdminTab, setActiveAdminTab] = useState<'users' | 'challenges' | 'broadcaster' | 'economy'>('users');
  
  // Announcement states
  const [newAnnouncement, setNewAnnouncement] = useState('');
  const [announcementsFeed, setAnnouncementsFeed] = useState<string[]>([
    'Double XP weekend is active! Get 2x completion scores on all health routines.',
    'IIT Bombay Guild secures #1 place on Regional Leaderboard! +50 Coins claimed.',
    'Oracle prediction engine upgraded to Gemini 3.5 Flash.'
  ]);

  // New Challenge form states
  const [chalTitle, setChalTitle] = useState('');
  const [chalDesc, setChalDesc] = useState('');
  const [chalTarget, setChalTarget] = useState(5);
  const [chalCategory, setChalCategory] = useState('Study');
  const [chalCoins, setChalCoins] = useState(200);
  const [chalDiamonds, setChalDiamonds] = useState(50);
  const [chalDuration, setChalDuration] = useState(7);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnouncement.trim()) return;
    onBroadcastAnnouncement(newAnnouncement);
    setAnnouncementsFeed(prev => [newAnnouncement, ...prev]);
    setNewAnnouncement('');
    alert("Holo-Announcements successfully routed to active guild portals!");
  };

  const handleCreateChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chalTitle.trim()) return;
    
    onAddChallenge({
      title: chalTitle,
      description: chalDesc || 'Active regional task in progress.',
      target: chalTarget,
      category: chalCategory,
      xpReward: chalCoins * 3,
      coinReward: chalCoins,
      diamondReward: chalDiamonds,
      daysRemaining: chalDuration,
      active: true,
      participantCount: 1,
      rewardCoins: chalCoins,
      rewardDiamonds: chalDiamonds,
      duration: chalDuration
    });

    setChalTitle('');
    setChalDesc('');
    setChalTarget(5);
    alert("New regional challenge successfully authorized!");
  };

  const handleIncrXP = (username: string) => {
    onUpdateLeaderboardXP(username, 500);
    alert(`Issued +500 XP Payload to blueprint for ${username}`);
  };

  return (
    <div className="space-y-6">
      
      {/* HUD MAIN ANNOUNCEMENTS RIPPLE */}
      <div className="bg-[#111827]/60 border-2 border-red-500/20 p-5 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 text-left relative overflow-hidden">
        <div className="space-y-1.5 z-10">
          <div className="inline-flex items-center gap-1.5 bg-red-500/10 border border-red-500/30 px-3.5 py-1 rounded-full text-red-400 font-mono text-[10px] font-extrabold tracking-widest animate-pulse">
            <Shield className="w-4.5 h-4.5" />
            <span>DEVELOPER CHASSIS OVERRIDE CONSOLE</span>
          </div>
          <h3 className="text-lg font-sans font-black text-white">Authorized Control Override: {userProfile.username}</h3>
          <p className="text-xs text-gray-400 font-mono leading-relaxed max-w-xl">
            This module provides developer access parameters. Manage active hero registries, modify core game balance values, deploy regional challenges, and broadcast announcements.
          </p>
        </div>

        <div className="flex items-center gap-4 text-center z-10 font-mono text-xs bg-[#09090B] border border-gray-800 p-3.5 rounded-2xl min-w-[160px]">
          <div>
            <span className="text-gray-500 text-[10px] uppercase">CONSOLE STATUS</span>
            <span className="text-emerald-400 font-bold block mt-1">▲ ROOT ACC</span>
          </div>
        </div>
      </div>

      {/* SUB-TAB CONTROLS */}
      <div className="flex flex-wrap items-center justify-start gap-1 bg-[#111827]/60 border border-gray-800 p-3 rounded-2xl backdrop-blur-sm shadow-xl">
        {(['users', 'challenges', 'broadcaster', 'economy'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveAdminTab(tab)}
            className={`px-4 py-2 rounded-xl border font-mono text-[10px] font-extrabold uppercase transition cursor-pointer ${
              activeAdminTab === tab 
                ? 'bg-red-500/10 border-red-500 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.1)]' 
                : 'bg-transparent border-transparent text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
            }`}
          >
            {tab === 'users' ? '👥 Users override' : (tab === 'challenges' ? '⚔️ Authorize Comps' : (tab === 'broadcaster' ? '📢 Broadcaster' : '🪙 Economy Multipliers'))}
          </button>
        ))}
      </div>

      {/* ADMIN TABS PANELS */}

      {/* TAB 1: USER REGISTRY */}
      {activeAdminTab === 'users' && (
        <div className="bg-[#111827]/60 border border-gray-800 rounded-3xl overflow-hidden shadow-xl text-left space-y-4 p-5 sm:p-6">
          <h4 className="font-mono text-xs font-black uppercase text-white tracking-wider border-b border-gray-800 pb-3 flex items-center gap-2">
            <Users className="w-4.5 h-4.5 text-cyan-400" />
            HERO DATABASE INTERCEPTION
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono text-xs text-gray-300">
              <thead>
                <tr className="bg-[#09090B]/50 border-b border-gray-800 text-[9px] uppercase tracking-wider text-gray-500">
                  <th className="py-2 px-3">Hero codename</th>
                  <th className="py-2 px-3">Guild school</th>
                  <th className="py-2 px-3 text-center">Active level</th>
                  <th className="py-2 px-3 text-right">TOTAL XP</th>
                  <th className="py-2 px-3 text-center">OVERRIDE ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60">
                {leaderboard.map(u => (
                  <tr key={u.username} className="hover:bg-red-500/5 transition">
                    <td className="py-3 px-3 flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded overflow-hidden border border-gray-700">
                        <img src={u.avatarUrl} alt={u.username} className="w-full h-full object-cover" />
                      </div>
                      <span className="font-bold text-white">{u.username}</span>
                    </td>
                    <td className="py-3 px-3">{u.school}</td>
                    <td className="py-3 px-3 text-center text-cyan-400 font-bold">{u.level}</td>
                    <td className="py-3 px-3 text-right text-yellow-400 font-bold">{u.xpTotal.toLocaleString()} XP</td>
                    <td className="py-3 px-3 text-center">
                      <button
                        onClick={() => handleIncrXP(u.username)}
                        className="px-2.5 py-1 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-black border border-red-500/30 text-[9px] uppercase font-bold rounded-lg transition cursor-pointer"
                      >
                        +500 XP PAYLOAD
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: AUTHORIZE CHALLENGES */}
      {activeAdminTab === 'challenges' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
          
          {/* CHALLENGE AUTHORIZATION FORM */}
          <div className="lg:col-span-5 bg-[#111827]/60 border border-gray-800 rounded-3xl p-5 shadow-xl space-y-4">
            <h4 className="font-mono text-xs font-black uppercase text-white tracking-wider border-b border-gray-800 pb-2">
              DEPLOY CHALLENGE PORTAL
            </h4>

            <form onSubmit={handleCreateChallenge} className="space-y-4 font-mono text-xs">
              
              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 uppercase">Challenge Title</label>
                <input 
                  type="text" 
                  required
                  placeholder="LeetCode 50 Streak"
                  value={chalTitle}
                  onChange={(e) => setChalTitle(e.target.value)}
                  className="w-full bg-[#09090B] border border-gray-800 focus:border-red-500 rounded-xl py-2.5 px-3 text-xs font-mono text-gray-200 outline-none transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-gray-400 uppercase">Challenge Description</label>
                <textarea
                  required
                  placeholder="Complete 2 logic problems daily to secure cognitive gems..."
                  rows={2}
                  value={chalDesc}
                  onChange={(e) => setChalDesc(e.target.value)}
                  className="w-full bg-[#09090B] border border-gray-800 focus:border-red-500 rounded-xl p-3 text-xs font-mono text-gray-200 outline-none resize-none transition"
                ></textarea>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase">Target (Days)</label>
                  <input 
                    type="number" 
                    required
                    min={1}
                    value={chalTarget}
                    onChange={(e) => setChalTarget(Number(e.target.value))}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-red-500 rounded-xl py-2 px-3 text-xs font-mono text-gray-200 outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase">Category</label>
                  <select
                    value={chalCategory}
                    onChange={(e) => setChalCategory(e.target.value)}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-red-500 rounded-xl py-2 px-1 text-xs font-mono text-gray-300 outline-none"
                  >
                    <option value="Study">Study</option>
                    <option value="Health">Health</option>
                    <option value="Mind">Mind</option>
                    <option value="Grind">Grind</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase">Duration (Days)</label>
                  <input 
                    type="number" 
                    required
                    min={1}
                    value={chalDuration}
                    onChange={(e) => setChalDuration(Number(e.target.value))}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-red-500 rounded-xl py-2 px-3 text-xs font-mono text-gray-200 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase">Coin Reward</label>
                  <input 
                    type="number" 
                    required
                    min={0}
                    value={chalCoins}
                    onChange={(e) => setChalCoins(Number(e.target.value))}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-red-500 rounded-xl py-2 px-3 text-xs font-mono text-gray-200"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase">Gem Reward</label>
                  <input 
                    type="number" 
                    required
                    min={0}
                    value={chalDiamonds}
                    onChange={(e) => setChalDiamonds(Number(e.target.value))}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-red-500 rounded-xl py-2 px-3 text-xs font-mono text-gray-200"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-red-500 hover:bg-red-400 text-black font-mono font-black text-xs uppercase tracking-widest rounded-xl transition cursor-pointer shadow-lg shadow-red-500/10"
              >
                DEPLOY COMP REGISTRY
              </button>

            </form>
          </div>

          {/* ACTIVE REGIONAL CHALLENGES */}
          <div className="lg:col-span-7 bg-[#111827]/60 border border-gray-800 rounded-3xl p-5 shadow-xl space-y-4">
            <h4 className="font-mono text-xs font-black uppercase text-white tracking-wider border-b border-gray-800 pb-2">
              ACTIVE CHALLENGE LEDGER
            </h4>

            <div className="space-y-3 font-mono text-xs text-gray-300 max-h-[300px] overflow-y-auto">
              {challenges.map(c => (
                <div key={c.id} className="bg-[#09090B] border border-gray-800 p-3 rounded-xl flex justify-between items-center gap-4">
                  <div>
                    <h5 className="font-extrabold text-white text-xs">{c.title}</h5>
                    <p className="text-[10px] text-gray-500 leading-normal mt-0.5">{c.description}</p>
                    <div className="text-[9px] text-cyan-400 font-bold mt-1 uppercase">
                      Category: {c.category} | target: {c.target} days
                    </div>
                  </div>
                  <div className="text-right text-[10px] text-yellow-500 font-extrabold flex-shrink-0">
                    🪙 +{c.rewardCoins} | 💎 +{c.rewardDiamonds}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: BROADCASTER PORTAL */}
      {activeAdminTab === 'broadcaster' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
          
          <div className="lg:col-span-5 bg-[#111827]/60 border border-gray-800 rounded-3xl p-5 shadow-xl space-y-4">
            <h4 className="font-mono text-xs font-black uppercase text-white tracking-wider border-b border-gray-800 pb-2">
              ROUTE HOLO-BROADCASTS
            </h4>

            <form onSubmit={handleBroadcast} className="space-y-3 font-mono text-xs">
              <textarea
                placeholder="Type dynamic announcements to route immediately to school guild logs..."
                rows={4}
                required
                value={newAnnouncement}
                onChange={(e) => setNewAnnouncement(e.target.value)}
                className="w-full bg-[#09090B] border border-gray-800 focus:border-red-500 rounded-xl p-3 text-xs font-mono text-gray-200 outline-none resize-none transition"
              ></textarea>

              <button
                type="submit"
                className="w-full py-2.5 bg-red-500 hover:bg-red-400 text-black font-mono font-black text-xs uppercase tracking-widest rounded-xl transition cursor-pointer shadow-lg shadow-red-500/10"
              >
                BROADCAST SIGNAL
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-[#111827]/60 border border-gray-800 rounded-3xl p-5 shadow-xl space-y-4">
            <h4 className="font-mono text-xs font-black uppercase text-white tracking-wider border-b border-gray-800 pb-2">
              ACTIVE SIGNAL ARCHIVE
            </h4>

            <div className="space-y-2.5 font-mono text-xs text-gray-300">
              {announcementsFeed.map((ann, idx) => (
                <div key={idx} className="bg-[#09090B] border border-gray-800 p-3 rounded-xl">
                  📢 {ann}
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 4: ECONOMY MULTIPLIERS */}
      {activeAdminTab === 'economy' && (
        <div className="bg-[#111827]/60 border border-gray-800 rounded-3xl p-6 text-left shadow-xl space-y-4">
          <h4 className="font-mono text-xs font-black uppercase text-white tracking-wider border-b border-gray-800 pb-3 flex items-center gap-2">
            <Coins className="w-4.5 h-4.5 text-yellow-500" />
            GAME ECONOMY CORE ADJUSTMENTS
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 font-mono text-xs text-gray-300">
            
            <div className="bg-[#09090B] border border-gray-800 p-4 rounded-xl space-y-3">
              <h5 className="font-extrabold text-white">XP COMPOSITE VALUE</h5>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Easy Routine Weight:</span>
                  <span className="text-emerald-400 font-bold">20 XP (1x)</span>
                </div>
                <div className="flex justify-between">
                  <span>Medium Routine Weight:</span>
                  <span className="text-yellow-400 font-bold">50 XP (1x)</span>
                </div>
                <div className="flex justify-between">
                  <span>Hard Routine Weight:</span>
                  <span className="text-red-400 font-bold">100 XP (1x)</span>
                </div>
              </div>
              <button 
                onClick={() => alert("Multipliers globally synced to [1.5x PROMO PATH].")}
                className="w-full py-2 bg-gray-800 hover:bg-gray-700 text-white font-bold uppercase text-[10px] rounded-lg tracking-widest transition"
              >
                APPLY 1.5x PROMO BOOST
              </button>
            </div>

            <div className="bg-[#09090B] border border-gray-800 p-4 rounded-xl space-y-3">
              <h5 className="font-extrabold text-white">COIN GENERATING RATIOS</h5>
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Daily Perfect Day bonus:</span>
                  <span className="text-yellow-400 font-bold">+50 Coins</span>
                </div>
                <div className="flex justify-between">
                  <span>Weekly Perfect Day bonus:</span>
                  <span className="text-yellow-400 font-bold">+200 Coins</span>
                </div>
                <div className="flex justify-between">
                  <span>Gems generation ratio:</span>
                  <span className="text-cyan-400 font-bold">100 XP : 10 GEMS</span>
                </div>
              </div>
              <button 
                onClick={() => alert("Gold generating multipliers safely throttled.")}
                className="w-full py-2 bg-gray-800 hover:bg-gray-700 text-white font-bold uppercase text-[10px] rounded-lg tracking-widest transition"
              >
                RECALIBRATE GENERATORS
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
