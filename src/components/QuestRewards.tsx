import React, { useState } from 'react';
import { Trophy, Sparkles, Flame, Coins, Shield, Star, Lock, Heart, Play, HelpCircle, CheckCircle, RefreshCw, Layers } from 'lucide-react';
import { Quest, Achievement, UserProfile } from '../types';

interface QuestRewardsProps {
  quests: Quest[];
  achievements: Achievement[];
  userProfile: UserProfile;
  onClaimQuestReward: (qId: string) => void;
  onSpinLuckyWheel: () => void;
  onOpenMysteryChest: (chestType: 'bronze' | 'silver' | 'gold') => void;
}

export default function QuestRewards({
  quests,
  achievements,
  userProfile,
  onClaimQuestReward,
  onSpinLuckyWheel,
  onOpenMysteryChest
}: QuestRewardsProps) {
  
  // Tab within Rewards/Gamification: 'quests', 'achievements', 'mystery_chests', 'lucky_spin'
  const [subTab, setSubTab] = useState<'quests' | 'achievements' | 'chests' | 'spin'>('quests');
  
  // Spinning Wheel states
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinAngle, setSpinAngle] = useState(0);
  const [spinResult, setSpinResult] = useState<string | null>(null);

  // Chest shake states
  const [openingChest, setOpeningChest] = useState<'bronze' | 'silver' | 'gold' | null>(null);
  const [chestPrize, setChestPrize] = useState<string | null>(null);

  const startWheelSpin = () => {
    if (isSpinning) return;
    if (userProfile.coins < 100) {
      alert("Insufficient Coins. Lucky Spin requires 100 Coins.");
      return;
    }
    
    setIsSpinning(true);
    setSpinResult(null);
    onSpinLuckyWheel(); // Trigger parent coin subtraction & diamond/XP addition
    
    const randomAngle = 1440 + Math.floor(Math.random() * 360);
    setSpinAngle(randomAngle);

    setTimeout(() => {
      setIsSpinning(false);
      const prizes = ['50 Diamonds', '1000 XP', 'Double XP Buff', 'Legendary Title: Omega', '100 Coins Rebate', 'Mystery Lootbox'];
      const finalPrizeIdx = Math.floor(Math.random() * prizes.length);
      setSpinResult(prizes[finalPrizeIdx]);
    }, 3000);
  };

  const executeOpenChest = (tier: 'bronze' | 'silver' | 'gold') => {
    const cost = tier === 'gold' ? 300 : (tier === 'silver' ? 150 : 50);
    if (userProfile.diamonds < cost) {
      alert(`Insufficient Diamonds! Opening a ${tier} chest requires ${cost} Diamonds.`);
      return;
    }

    setOpeningChest(tier);
    setChestPrize(null);
    onOpenMysteryChest(tier);

    setTimeout(() => {
      let prize = '';
      if (tier === 'gold') {
        prize = '⭐ [LEGENDARY FRAME: COSMIC OMEGA] + 2500 XP + 500 Coins';
      } else if (tier === 'silver') {
        prize = '💎 [EPIC BADGE: ZEN MASTER] + 1000 XP + 200 Coins';
      } else {
        prize = '📦 [COMMON BADGE: APPRENTICE] + 300 XP + 50 Coins';
      }
      setChestPrize(prize);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* DOUBLE-TIER SUB-NAVIGATION BAR */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#111827]/60 border border-gray-800 p-4 rounded-2xl backdrop-blur-sm shadow-xl text-left">
        <div className="flex flex-wrap gap-1">
          {(['quests', 'achievements', 'chests', 'spin'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setSubTab(tab)}
              className={`px-4 py-2 rounded-xl border font-mono text-[10px] font-extrabold uppercase transition cursor-pointer ${
                subTab === tab 
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                  : 'bg-transparent border-transparent text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
              }`}
            >
              {tab === 'quests' ? '📋 Quests' : (tab === 'achievements' ? '🏆 Achievements' : (tab === 'chests' ? '📦 Mystery Chests' : '🎡 Lucky Spin'))}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 font-mono text-xs">
          <div className="flex items-center gap-1.5 text-yellow-400 bg-yellow-400/5 border border-yellow-400/20 px-3 py-1 rounded-full">
            <Coins className="w-3.5 h-3.5" />
            <span>{userProfile.coins} COINS</span>
          </div>
          <div className="flex items-center gap-1.5 text-cyan-400 bg-cyan-400/5 border border-cyan-400/20 px-3 py-1 rounded-full">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{userProfile.diamonds} GEMS</span>
          </div>
        </div>
      </div>

      {/* RENDER ACTIVE TAB COMPONENT */}

      {/* TAB 1: QUESTS PANEL */}
      {subTab === 'quests' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* QUEST CATEGORIES: DAILY, WEEKLY, MONTHLY */}
            {['daily', 'weekly', 'monthly'].map(tier => {
              const tierQuests = quests.filter(q => q.tier === tier);
              
              return (
                <div key={tier} className="bg-[#111827]/60 border border-gray-800 rounded-3xl p-5 shadow-xl space-y-4 text-left">
                  <h4 className="font-mono text-xs font-black uppercase tracking-widest text-emerald-400 border-b border-gray-800/80 pb-2">
                    {tier} Missions
                  </h4>
                  
                  <div className="space-y-3">
                    {tierQuests.map(quest => {
                      const percent = Math.min(100, Math.floor((quest.progress / quest.target) * 100));
                      
                      return (
                        <div key={quest.id} className="bg-[#09090B] border border-gray-800 p-3 rounded-xl space-y-2 relative group overflow-hidden">
                          <div className="flex justify-between items-start">
                            <div>
                              <h5 className="text-xs font-extrabold text-white">{quest.title}</h5>
                              <p className="text-[10px] text-gray-500 leading-normal mt-0.5">{quest.description}</p>
                            </div>
                            {quest.isClaimed && (
                              <span className="text-[9px] font-mono text-emerald-400 font-bold bg-emerald-500/15 px-1.5 py-0.5 rounded">CLAIMED</span>
                            )}
                          </div>

                          <div className="space-y-1 pt-1">
                            <div className="flex justify-between text-[9px] font-mono text-gray-400">
                              <span>PROGRESS: {quest.progress}/{quest.target}</span>
                              <span>{percent}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${percent}%` }}></div>
                            </div>
                          </div>

                          <div className="flex justify-between items-center pt-1 border-t border-gray-800/40">
                            <span className="text-[9px] font-mono text-yellow-500 font-bold">
                              🪙 +{quest.coinReward} | 💎 +{quest.xpReward} XP
                            </span>
                            
                            {!quest.isClaimed && quest.progress >= quest.target && (
                              <button
                                onClick={() => onClaimQuestReward(quest.id)}
                                className="px-2 py-1 bg-emerald-500 text-black font-mono text-[9px] font-black uppercase rounded transition hover:bg-emerald-400 cursor-pointer"
                              >
                                CLAIM
                              </button>
                            )}

                            {!quest.isClaimed && quest.progress < quest.target && (
                              <span className="text-[8px] font-mono text-gray-500">GRINDING</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

          </div>

          {/* SEASON PASS PROGRESION */}
          <div className="bg-[#111827]/60 border border-gray-800 p-6 rounded-3xl text-left shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-gray-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-yellow-500/10 rounded-lg text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h4 className="font-mono text-xs font-black uppercase text-white tracking-wider">SEASON PASS: GENESIS STAGE</h4>
                  <p className="text-[9px] font-mono text-gray-500 uppercase">Tier rewards unlock at level checkpoints</p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-yellow-400 bg-yellow-500/10 border border-yellow-500/20 px-2.5 py-1 rounded-md font-bold">
                PREMIUM PATH ACCESS
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
              {[1, 2, 3, 4, 5].map(tier => {
                const isUnlocked = userProfile.level >= tier * 2;
                return (
                  <div key={tier} className={`bg-[#09090B] border p-3.5 rounded-2xl flex flex-col items-center justify-between h-36 relative ${
                    isUnlocked ? 'border-yellow-500/40' : 'border-gray-800/80 opacity-60'
                  }`}>
                    <div className="absolute top-2 left-2 text-[8px] font-mono text-gray-500">TIER 0{tier}</div>
                    
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm ${
                      isUnlocked ? 'bg-yellow-500/10 text-yellow-400' : 'bg-gray-800 text-gray-500'
                    }`}>
                      {tier === 1 ? '🪙' : (tier === 2 ? '📦' : (tier === 3 ? '💎' : (tier === 4 ? '👑' : '⭐')))}
                    </div>

                    <div className="text-center">
                      <div className="text-[10px] font-mono font-bold text-white">
                        {tier === 1 ? '500 Coins' : (tier === 2 ? 'Bronze Loot' : (tier === 3 ? '150 Gems' : (tier === 4 ? 'Titan Frame' : 'Omega Title')))}
                      </div>
                      <div className="text-[8px] font-mono text-gray-500 mt-1">
                        {isUnlocked ? 'UNLOCKED' : `Lvl ${tier * 2} Required`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ACHIEVEMENTS PANEL */}
      {subTab === 'achievements' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {achievements.map(ach => (
            <div key={ach.id} className={`bg-[#111827]/60 border p-4 rounded-2xl shadow-xl flex gap-3.5 items-start relative overflow-hidden ${
              ach.isUnlocked ? 'border-emerald-500/30' : 'border-gray-800/80 opacity-65'
            }`}>
              
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border ${
                ach.isUnlocked ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-gray-800/60 border-gray-800 text-gray-500'
              }`}>
                {ach.icon === 'Crown' ? '👑' : (ach.icon === 'Zap' ? '⚡' : (ach.icon === 'BookOpen' ? '📖' : '🔥'))}
              </div>

              <div className="space-y-1 flex-grow">
                <div className="flex justify-between items-center">
                  <h5 className="text-xs font-black text-white">{ach.title}</h5>
                  {ach.isUnlocked && (
                    <span className="text-[8px] font-mono text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                      SECURED
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-gray-500 leading-normal">{ach.description}</p>
                <div className="text-[9px] font-mono text-yellow-500 font-extrabold pt-1">
                  REWARD: {ach.xpReward} XP + CUSTOM TITLE
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* TAB 3: MYSTERY CHESTS PANEL */}
      {subTab === 'chests' && (
        <div className="space-y-6 text-left">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <span className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider">[ SYSTEM HOLO-CHESTS ]</span>
            <h3 className="text-xl font-black text-white">Engage Loot Reservoirs</h3>
            <p className="text-xs text-gray-500 font-mono">Spend diamond gems earned from perfect daily streaks to open high-tier chests containing cosmetic title layers and badges.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* CHEST 1: BRONZE */}
            <div className="bg-[#111827]/60 border border-gray-800 hover:border-gray-700 rounded-3xl p-6 flex flex-col items-center justify-between text-center space-y-4 shadow-xl">
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-gray-500">TIER I RESERVOIR</span>
                <h4 className="text-sm font-mono font-black text-white">BRONZE CHASSIS</h4>
              </div>

              {/* Chest visual shake or static */}
              <div className="w-24 h-24 bg-[#09090B] border border-gray-800 rounded-full flex items-center justify-center text-4xl shadow-inner relative">
                📦
                {openingChest === 'bronze' && <div className="absolute inset-0 border-2 border-dashed border-gray-500 rounded-full animate-spin"></div>}
              </div>

              <div className="space-y-1">
                <div className="text-xs font-mono text-cyan-400 font-extrabold">50 GEMS TO OPEN</div>
                <div className="text-[9px] text-gray-500 font-mono">Contains Apprentice badges, basic XP buffs.</div>
              </div>

              <button
                onClick={() => executeOpenChest('bronze')}
                disabled={openingChest !== null}
                className="w-full py-2 bg-gray-800 hover:bg-gray-700 text-white font-mono text-xs font-bold uppercase tracking-wider rounded-xl transition cursor-pointer"
              >
                DEPLOY KEY
              </button>
            </div>

            {/* CHEST 2: SILVER */}
            <div className="bg-[#111827]/60 border border-gray-800 hover:border-cyan-500/40 rounded-3xl p-6 flex flex-col items-center justify-between text-center space-y-4 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-cyan-500/10 text-cyan-400 px-3 py-1 text-[8px] font-mono font-bold uppercase rounded-bl-xl border-l border-b border-cyan-500/30">EPIC</div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-cyan-400">TIER II RESERVOIR</span>
                <h4 className="text-sm font-mono font-black text-white">SILVER HYBRID</h4>
              </div>

              <div className="w-24 h-24 bg-[#09090B] border-2 border-cyan-500/30 rounded-full flex items-center justify-center text-4xl shadow-[0_0_15px_rgba(6,182,212,0.1)] relative">
                🛡️
                {openingChest === 'silver' && <div className="absolute inset-0 border-2 border-dashed border-cyan-500 rounded-full animate-spin"></div>}
              </div>

              <div className="space-y-1">
                <div className="text-xs font-mono text-cyan-400 font-extrabold">150 GEMS TO OPEN</div>
                <div className="text-[9px] text-gray-500 font-mono">Contains Zen Master badges, 1000XP payloads.</div>
              </div>

              <button
                onClick={() => executeOpenChest('silver')}
                disabled={openingChest !== null}
                className="w-full py-2 bg-cyan-500/10 hover:bg-cyan-500 hover:text-black border border-cyan-500/30 text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider rounded-xl transition cursor-pointer"
              >
                DEPLOY KEY
              </button>
            </div>

            {/* CHEST 3: GOLD */}
            <div className="bg-[#111827]/60 border border-gray-800 hover:border-yellow-500/40 rounded-3xl p-6 flex flex-col items-center justify-between text-center space-y-4 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-yellow-500/10 text-yellow-400 px-3 py-1 text-[8px] font-mono font-bold uppercase rounded-bl-xl border-l border-b border-yellow-500/30">MYTHIC</div>
              <div className="space-y-1">
                <span className="font-mono text-[9px] text-yellow-400">TIER III RESERVOIR</span>
                <h4 className="text-sm font-mono font-black text-white">ROYAL CHASSIS</h4>
              </div>

              <div className="w-24 h-24 bg-[#09090B] border-2 border-yellow-500/40 rounded-full flex items-center justify-center text-4xl shadow-[0_0_20px_rgba(234,179,8,0.15)] relative">
                👑
                {openingChest === 'gold' && <div className="absolute inset-0 border-2 border-dashed border-yellow-500 rounded-full animate-spin"></div>}
              </div>

              <div className="space-y-1">
                <div className="text-xs font-mono text-cyan-400 font-extrabold">300 GEMS TO OPEN</div>
                <div className="text-[9px] text-gray-500 font-mono">Guarantees Legendary Cosmic Omega frames.</div>
              </div>

              <button
                onClick={() => executeOpenChest('gold')}
                disabled={openingChest !== null}
                className="w-full py-2 bg-yellow-500/10 hover:bg-yellow-500 hover:text-black border border-yellow-500/30 text-yellow-400 font-mono text-xs font-bold uppercase tracking-wider rounded-xl transition cursor-pointer"
              >
                DEPLOY KEY
              </button>
            </div>

          </div>

          {/* PRIZE DISPLAY MODAL OR NOTIFICATION ZONE */}
          {openingChest && (
            <div className="p-4 bg-[#09090B] border border-gray-800 rounded-2xl text-center space-y-2 mt-6">
              <div className="font-mono text-xs text-yellow-400 font-black uppercase animate-pulse">
                {chestPrize ? '[ EXTRACTION SECURED ]' : `DECRYPTING ${openingChest.toUpperCase()} RESERVOIR CORE...`}
              </div>
              <p className="text-sm font-mono font-bold text-white">
                {chestPrize || 'Standby for decryption signal...'}
              </p>
              {chestPrize && (
                <button
                  onClick={() => {
                    setOpeningChest(null);
                    setChestPrize(null);
                  }}
                  className="px-4 py-1.5 bg-gray-800 hover:bg-gray-700 text-white font-mono text-[10px] rounded-lg mt-2 transition"
                >
                  DISMISS
                </button>
              )}
            </div>
          )}

        </div>
      )}

      {/* TAB 4: LUCKY SPIN WHEEL */}
      {subTab === 'spin' && (
        <div className="space-y-6 text-center max-w-lg mx-auto">
          
          <div className="space-y-1">
            <span className="font-mono text-xs text-yellow-400 font-bold uppercase tracking-wider">[ FORTUNE HARVESTER ]</span>
            <h3 className="text-xl font-black text-white">Lucky Holo-Spin</h3>
            <p className="text-xs text-gray-500 font-mono">Consumes 100 gold coins per spin. Secure double XP buffers, secret titles, or rebate gold cores!</p>
          </div>

          {/* WHEEL SHASSIS */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto flex items-center justify-center bg-[#111827]/40 border border-gray-800 rounded-full p-6 shadow-2xl relative">
            
            {/* WHEEL BODY */}
            <div 
              className="w-full h-full rounded-full border-4 border-emerald-500/40 relative overflow-hidden transition-transform duration-[3000ms] ease-out shadow-[0_0_25px_rgba(16,185,129,0.1)] bg-gradient-to-tr from-[#09090B] to-[#111827]"
              style={{ transform: `rotate(${spinAngle}deg)` }}
            >
              {/* SLICE MARKERS (VIRTUAL SECTORS) */}
              <div className="absolute top-0 bottom-0 left-[50%] right-[50%] border-l-2 border-emerald-500/20"></div>
              <div className="absolute left-0 right-0 top-[50%] bottom-[50%] border-t-2 border-emerald-500/20"></div>
              
              {/* Prize text labels */}
              <div className="absolute top-4 left-[40%] right-[40%] font-mono text-[8px] text-gray-500 text-center uppercase font-black">1000 XP</div>
              <div className="absolute bottom-4 left-[40%] right-[40%] font-mono text-[8px] text-yellow-500 text-center uppercase font-black">Omega Title</div>
              <div className="absolute left-4 top-[45%] font-mono text-[8px] text-cyan-400 text-center uppercase font-black">50 Gems</div>
              <div className="absolute right-4 top-[45%] font-mono text-[8px] text-purple-400 text-center uppercase font-black">Lootbox</div>
            </div>

            {/* NEEDLE POINTER */}
            <div className="absolute top-4 w-4 h-6 bg-red-500 clip-triangle z-20"></div>

            {/* CENTER SPIN CORE */}
            <button
              onClick={startWheelSpin}
              disabled={isSpinning}
              className="absolute w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-black uppercase flex items-center justify-center transition shadow-lg shadow-emerald-500/30 cursor-pointer z-10 select-none"
            >
              SPIN
            </button>

          </div>

          {/* SPIN RESULTS FEED */}
          {spinResult && (
            <div className="p-4 bg-[#09090B] border border-gray-800 rounded-2xl text-center space-y-2 mt-4 animate-bounce">
              <div className="font-mono text-xs text-emerald-400 font-black uppercase">[ EXTRACTION SECURED ]</div>
              <p className="text-sm font-mono font-bold text-white">
                Prize Transferred: <span className="text-yellow-400 font-black">{spinResult}</span>
              </p>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
