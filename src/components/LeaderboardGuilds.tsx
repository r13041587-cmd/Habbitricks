import React, { useState } from 'react';
import { Trophy, Star, Shield, Users, MessageSquare, Heart, Send, Plus, Award, AlertTriangle } from 'lucide-react';
import { LeaderboardEntry, Challenge, SocialMessage, UserProfile } from '../types';
import { sound } from '../utils/audio';

interface LeaderboardGuildsProps {
  leaderboard: LeaderboardEntry[];
  challenges: Challenge[];
  chats: SocialMessage[];
  userProfile: UserProfile;
  onJoinChallenge: (cId: string) => void;
  onSendChatMessage: (text: string) => void;
  onCheerFriend: (fId: string) => void;
}

export default function LeaderboardGuilds({
  leaderboard,
  challenges,
  chats,
  userProfile,
  onJoinChallenge,
  onSendChatMessage,
  onCheerFriend
}: LeaderboardGuildsProps) {
  
  // Tabs: 'leaderboard', 'guilds', 'global_chat', 'competitions'
  const [tab, setTab] = useState<'leaderboard' | 'guilds' | 'chat' | 'competitions'>('leaderboard');
  const [filter, setFilter] = useState<'global' | 'school' | 'friends'>('global');
  
  // Chat message state
  const [chatInput, setChatInput] = useState('');

  const filteredLeaderboard = leaderboard.filter(entry => {
    if (filter === 'school') return entry.school === userProfile.school;
    if (filter === 'friends') return entry.isFriend || entry.username === userProfile.username;
    return true; // Global
  }).sort((a, b) => b.level - a.level);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sound.playSuccess();
    onSendChatMessage(chatInput);
    setChatInput('');
  };

  return (
    <div className="space-y-6">
      
      {/* HUD MAIN DIRECTIVE HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-sm shadow-xl text-left">
        <div className="flex flex-wrap gap-1.5">
          {(['leaderboard', 'competitions', 'chat', 'guilds'] as const).map(item => (
            <button
              key={item}
              onClick={() => { sound.playAction(); setTab(item); }}
              className={`px-4 py-2.5 rounded-xl border font-mono text-[10px] font-extrabold uppercase transition-all cursor-pointer ${
                tab === item 
                  ? 'bg-blue-600/15 border-blue-500/50 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)] font-black' 
                  : 'bg-transparent border-transparent text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {item === 'leaderboard' ? '🏆 Leaderboards' : (item === 'competitions' ? '⚔️ Competitions' : (item === 'chat' ? '💬 Global Chat' : '🛡️ Guild Garrison'))}
            </button>
          ))}
        </div>

        <span className="font-mono text-[9px] text-white/40 uppercase tracking-wider">
          Guild Node: [{userProfile.school || 'IIT Bombay'}]
        </span>
      </div>

      {/* RENDER CHOSEN TAB */}

      {/* TAB 1: LEADERBOARDS */}
      {tab === 'leaderboard' && (
        <div className="space-y-5">
          {/* FILTER CONTROLS */}
          <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10 w-fit">
            {(['global', 'school', 'friends'] as const).map(f => (
              <button
                key={f}
                onClick={() => { sound.playClick(); setFilter(f); }}
                className={`px-3 py-1.5 rounded-lg font-mono text-[9px] font-extrabold uppercase transition cursor-pointer ${
                  filter === f 
                    ? 'bg-blue-600/10 border border-blue-500/20 text-blue-400 font-black' 
                    : 'bg-transparent border-transparent text-white/40 hover:text-white/80'
                }`}
              >
                {f === 'global' ? '🌍 Global Sphere' : (f === 'school' ? '🏫 School Guild' : '👥 Friends Garrison')}
              </button>
            ))}
          </div>

          {/* LEADERBOARD TABLE */}
          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-xl text-left">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-black/25 border-b border-white/10 font-mono text-[9px] text-white/40 uppercase tracking-widest">
                    <th className="py-3 px-4 text-center w-12">Rank</th>
                    <th className="py-3 px-4">Hero details</th>
                    <th className="py-3 px-4">Active Guild</th>
                    <th className="py-3 px-4 text-center">League Rating</th>
                    <th className="py-3 px-4 text-right">DISCIPLINE SCORE</th>
                    <th className="py-3 px-4 text-center w-24">CHEER FEED</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60 font-mono text-xs">
                  {filteredLeaderboard.map((entry, idx) => {
                    const isSelf = entry.username === userProfile.username;
                    const isFirst = idx === 0;
                    const isSecond = idx === 1;
                    const isThird = idx === 2;

                    return (
                      <tr 
                        key={entry.username} 
                        className={`transition ${isSelf ? 'bg-emerald-500/5 hover:bg-emerald-500/10' : 'hover:bg-[#111827]'}`}
                      >
                        <td className="py-3 px-4 text-center">
                          {isFirst ? (
                            <span className="text-xl">👑</span>
                          ) : isSecond ? (
                            <span className="text-lg text-gray-300">🥈</span>
                          ) : isThird ? (
                            <span className="text-lg text-amber-600">🥉</span>
                          ) : (
                            <span className="font-extrabold text-gray-400">#{entry.rank}</span>
                          )}
                        </td>

                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl overflow-hidden border border-gray-700 relative">
                              <img src={entry.avatarUrl} alt={entry.username} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              {isSelf && <div className="absolute inset-0 border-2 border-emerald-400 rounded-xl"></div>}
                            </div>
                            <div>
                              <div className="font-bold text-white flex items-center gap-1">
                                <span>{entry.username}</span>
                                {isSelf && <span className="text-[8px] bg-emerald-500/20 text-emerald-400 px-1 py-0.2 rounded">YOU</span>}
                              </div>
                              <span className="text-[10px] text-gray-500 uppercase">Level {entry.level} Warrior</span>
                            </div>
                          </div>
                        </td>

                        <td className="py-3 px-4 text-gray-300">
                          {entry.school}
                        </td>

                        <td className="py-3 px-4 text-center">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            entry.currentLeague.includes('Radiant') ? 'text-purple-400 bg-purple-950/20 border-purple-500/30' : 'text-cyan-400 bg-cyan-950/20 border-cyan-500/30'
                          }`}>
                            {entry.currentLeague}
                          </span>
                        </td>

                        <td className="py-3 px-4 text-right text-yellow-400 font-extrabold">
                          {entry.xpTotal.toLocaleString()} XP
                        </td>

                        <td className="py-3 px-4 text-center">
                          {!isSelf && (
                            <button
                              onClick={() => { sound.playSuccess(); onCheerFriend(entry.username); }}
                              className="px-2.5 py-1 bg-gray-800 hover:bg-emerald-500 hover:text-black rounded text-[9px] font-bold uppercase transition flex items-center gap-1 mx-auto cursor-pointer"
                            >
                              <Heart className="w-3 h-3 fill-current" />
                              <span>Cheer</span>
                            </button>
                          )}
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COMPETITIONS */}
      {tab === 'competitions' && (
        <div className="space-y-6 text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {challenges.map(chal => {
              const hasJoined = chal.participants.includes(userProfile.username);
              const percent = Math.min(100, Math.floor((chal.progress / chal.target) * 100));

              return (
                <div key={chal.id} className="bg-[#111827]/60 border border-gray-800 rounded-3xl p-5 flex flex-col justify-between h-64 shadow-xl relative overflow-hidden group">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono text-cyan-400 font-bold uppercase tracking-widest">{chal.category.toUpperCase()} COMP</span>
                      <span className="text-[9px] text-gray-500 font-mono">{chal.duration} DAYS REMAINING</span>
                    </div>

                    <h4 className="text-sm font-black text-white">{chal.title}</h4>
                    <p className="text-[11px] text-gray-400 leading-normal">{chal.description}</p>
                  </div>

                  {hasJoined && (
                    <div className="space-y-1.5 pt-2">
                      <div className="flex justify-between text-[9px] font-mono text-gray-400">
                        <span>YOUR PROGRESS: {chal.progress}/{chal.target}</span>
                        <span>{percent}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${percent}%` }}></div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-3 border-t border-gray-800/40">
                    <span className="text-[10px] font-mono text-yellow-500 font-bold">
                      🪙 +{chal.rewardCoins} | 💎 +{chal.rewardDiamonds} GEMS
                    </span>

                    {hasJoined ? (
                      <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                        ACTIVE QUEST
                      </span>
                    ) : (
                      <button
                        onClick={() => { sound.playSuccess(); onJoinChallenge(chal.id); }}
                        className="px-3.5 py-1.5 bg-cyan-500 text-black font-mono text-[10px] font-black uppercase rounded-lg transition hover:bg-cyan-400 cursor-pointer"
                      >
                        JOIN COMP
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: GLOBAL CHAT */}
      {tab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)] min-h-[450px] text-left">
          
          {/* CHAT LOG STREAM */}
          <div className="lg:col-span-8 flex flex-col justify-between bg-[#111827]/60 border border-gray-800 rounded-3xl overflow-hidden shadow-xl">
            
            {/* CHAT CHANNELS HEADER */}
            <div className="p-4 bg-[#09090B]/50 border-b border-gray-800 flex items-center justify-between font-mono text-xs text-gray-400">
              <span className="font-bold text-white uppercase flex items-center gap-1.5">
                <Users className="w-4 h-4 text-emerald-400" />
                GLOBAL HARVESTER COMMUNICATOR
              </span>
              <span>18 Active Peers</span>
            </div>

            {/* MESSAGE CONTAINER */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 max-h-[300px]">
              {chats.map(chat => {
                const isSelf = chat.sender === userProfile.username;
                return (
                  <div key={chat.id} className={`flex gap-3 text-left ${isSelf ? 'justify-end' : 'justify-start'}`}>
                    {!isSelf && (
                      <div className="w-8 h-8 rounded-lg overflow-hidden border border-gray-700 flex-shrink-0">
                        <img src={chat.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80"} alt={chat.sender} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className={`p-3 rounded-2xl max-w-sm text-xs border ${
                      isSelf 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 font-mono font-medium' 
                        : 'bg-[#09090B]/60 border-gray-800 text-gray-300'
                    }`}>
                      <div className="flex items-center justify-between gap-4 mb-1 text-[9px] font-mono text-gray-500">
                        <span className="font-extrabold text-gray-300">{chat.sender}</span>
                        <span>{chat.time}</span>
                      </div>
                      <p>{chat.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* SEND MESSAGE CHASSIS */}
            <form onSubmit={handleSendChat} className="p-4 bg-[#09090B]/30 border-t border-gray-800 flex gap-2">
              <input 
                type="text" 
                placeholder="Transmit message to active guilds..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-grow bg-[#09090B] border border-gray-800 focus:border-emerald-500 rounded-xl py-2 px-4 text-xs font-mono text-gray-200 outline-none transition"
              />
              <button
                type="submit"
                className="p-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black rounded-xl transition cursor-pointer flex items-center justify-center shadow-lg"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>

          {/* CHAT GARRISON PANEL: FRIENDS SUMMARY */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-[#111827]/60 border border-gray-800 rounded-2xl p-5 shadow-xl space-y-4">
              <h4 className="font-mono text-xs font-black uppercase tracking-wider text-white border-b border-gray-800 pb-2">
                ACTIVE COGNITIVE GRINDERS
              </h4>

              <div className="space-y-3">
                {leaderboard.filter(e => e.isFriend).slice(0, 4).map(f => (
                  <div key={f.username} className="flex justify-between items-center bg-[#09090B] p-2.5 rounded-xl border border-gray-800/80">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg overflow-hidden border border-gray-700">
                        <img src={f.avatarUrl} alt={f.username} className="w-full h-full object-cover" />
                      </div>
                      <div className="font-mono text-xs">
                        <span className="text-white font-bold block">{f.username}</span>
                        <span className="text-[9px] text-gray-500 block">Lvl {f.level} Warrior</span>
                      </div>
                    </div>
                    <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono font-bold animate-pulse">ONLINE</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 4: GUILDS PANEL */}
      {tab === 'guilds' && (
        <div className="space-y-6 text-left">
          
          <div className="bg-[#111827]/60 border border-gray-800 p-6 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 px-3 py-1 rounded-full text-yellow-500 font-mono text-[10px] font-bold">
                ★ GUILD ALPHA STAGE
              </div>
              <h3 className="text-xl font-black text-white">{userProfile.school || 'IIT Bombay'} Garrison Guild</h3>
              <p className="text-xs text-gray-400 max-w-xl font-mono leading-relaxed">
                You are currently deployed inside the **[{userProfile.school || 'IIT Bombay'}]** active guild. Together with 14 other heroes, you compete weekly against regional high schools to secure global loot cores and multiplier tokens.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center p-4 bg-[#09090B] border border-gray-800 rounded-2xl min-w-[150px]">
              <span className="font-mono text-[9px] text-gray-500 uppercase">WEEKLY RANKING</span>
              <span className="text-2xl font-black text-yellow-500 mt-1">#4 GRADE</span>
              <span className="text-[9px] text-emerald-400 font-bold mt-1">▲ CLIMBING</span>
            </div>
          </div>

          {/* ACTIVE ANNOUNCEMENTS */}
          <div className="bg-[#111827]/60 border border-gray-800 p-5 rounded-2xl shadow-xl space-y-3">
            <h4 className="font-mono text-xs font-black uppercase text-yellow-500 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-yellow-500 animate-pulse" />
              GUILD DIRECTIVE CHANNELS
            </h4>
            <div className="p-3.5 bg-[#09090B] border border-gray-800 rounded-xl font-mono text-xs text-gray-300 leading-relaxed">
              📢 <span className="text-white font-bold">ANNOUNCEMENT:</span> We are currently 4,500 XP behind the leading BITS Pilani Guild. Double check your study logs by Sunday to push us into the **Radiant Bronze V** tier! Check quest matrices immediately.
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
