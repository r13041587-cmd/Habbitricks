import React from 'react';
import { Shield, Sparkles, Trophy, Flame, ChevronRight, Gamepad2, Brain, Heart, Layers, Target, ChevronDown } from 'lucide-react';
import { sound } from '../utils/audio';

interface LandingPageProps {
  onStart: () => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const handleStart = () => {
    sound.playSuccess();
    onStart();
  };
  return (
    <div className="min-h-screen bg-[#09090B] text-gray-100 font-sans selection:bg-emerald-500 selection:text-black overflow-hidden relative">
      
      {/* GLOWING AMBIENT SPACE BG */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-500/10 blur-[150px] animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-purple-600/10 blur-[180px] animate-pulse" style={{ animationDuration: '12s' }}></div>
        <div className="absolute top-[30%] left-[40%] w-[40vw] h-[40vw] rounded-full bg-cyan-500/5 blur-[120px]"></div>
      </div>

      {/* FLOATY PARTICLES */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        {[...Array(20)].map((_, idx) => (
          <div
            key={idx}
            className="absolute rounded-full bg-white animate-bounce"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${2 + Math.random() * 4}px`,
              height: `${2 + Math.random() * 4}px`,
              animationDuration: `${3 + Math.random() * 5}s`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          ></div>
        ))}
      </div>

      {/* LANDING HEADER */}
      <header className="relative z-10 border-b border-gray-800/60 bg-[#09090B]/60 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 flex items-center justify-center font-black text-black text-lg shadow-[0_0_15px_rgba(16,185,129,0.4)]">
              H
            </div>
            <span className="font-mono text-base tracking-widest font-extrabold text-white">
              HABIT<span className="text-emerald-400">VERSE</span>
            </span>
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden md:inline text-xs font-mono text-gray-400 uppercase tracking-widest">
              [ BUILD v2.8.5 ]
            </span>
            <button
              onClick={handleStart}
              className="relative group px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 rounded-xl font-mono text-xs font-bold text-black tracking-wider uppercase transition shadow-lg shadow-emerald-500/20 cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-1">
                Enter Console <ChevronRight className="w-4 h-4" />
              </span>
              <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition duration-300"></div>
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-12 md:pt-24 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* LEFT COLUMN: HERO TEXT */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1.5 rounded-full text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <Gamepad2 className="w-4 h-4 animate-bounce" />
            <span>THE RPG OF REAL-WORLD HABIT BUILDING</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-white font-sans">
            Level Up Your <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Real Life.
            </span>
          </h1>
          
          <p className="text-gray-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Stop tracking habits in boring, static spreadsheets. Welcome to **Habitverse**, where every wake up, study block, and push-up earns you XP, levels your life character, climbs seasonal competitive leagues, and unlocks legendary loot chests.
          </p>

          {/* XP & PROGRESSION CARD PREVIEW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mt-8 p-1">
            <div className="bg-[#111827]/80 border border-gray-800 rounded-2xl p-4 shadow-xl backdrop-blur-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-gray-400 uppercase">HERO PROGRESION</span>
                <span className="text-emerald-400 font-mono text-xs font-bold">+250 XP</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-400 to-amber-500 flex items-center justify-center font-mono font-black text-black text-sm">
                  Lvl 8
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between text-[10px] font-mono text-gray-400 mb-1">
                    <span>Warrior Grade</span>
                    <span>90% Complete</span>
                  </div>
                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="w-[90%] h-full bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#111827]/80 border border-gray-800 rounded-2xl p-4 shadow-xl backdrop-blur-sm flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-gray-400 uppercase">ACTIVE LEAGUE</span>
                <span className="text-[10px] bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 px-2 py-0.5 rounded-full font-mono font-bold">BRONZE V</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Trophy className="w-5 h-5 text-yellow-400 animate-spin" style={{ animationDuration: '8s' }} />
                <span className="text-white font-mono text-xs font-bold">Top 12% in IIT Bombay Guild</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <button
              onClick={handleStart}
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-mono font-extrabold uppercase tracking-widest text-sm rounded-xl transition duration-300 shadow-lg shadow-emerald-500/10 hover:shadow-cyan-500/20 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Launch Your Quest</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition duration-300" />
            </button>
            <a
              href="#features"
              className="px-6 py-4 bg-[#111827]/60 hover:bg-gray-800/40 border border-gray-800 rounded-xl text-gray-300 hover:text-white font-mono text-xs font-bold uppercase tracking-wider text-center transition flex items-center justify-center gap-1"
            >
              <span>Review Capabilities</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>

          {/* SOCIAL STATS COUNTER */}
          <div className="flex items-center gap-6 pt-6 border-t border-gray-800/40 max-w-md">
            <div>
              <div className="font-mono text-xl font-extrabold text-white">45,000+</div>
              <div className="text-[10px] font-mono text-gray-500 uppercase">HEROES ACTIVE</div>
            </div>
            <div className="w-px h-8 bg-gray-800"></div>
            <div>
              <div className="font-mono text-xl font-extrabold text-emerald-400">1.2M+</div>
              <div className="text-[10px] font-mono text-gray-500 uppercase">ROUTINES COMPLETED</div>
            </div>
            <div className="w-px h-8 bg-gray-800"></div>
            <div>
              <div className="font-mono text-xl font-extrabold text-cyan-400">98.2%</div>
              <div className="text-[10px] font-mono text-gray-500 uppercase">RETENTION RATE</div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: 3D GLOWING PLANET / HUD MOCKUP */}
        <div className="lg:col-span-5 flex justify-center items-center relative min-h-[400px]">
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
            
            {/* GLOWING AMBIENT OUTER RING */}
            <div className="absolute inset-0 border-2 border-emerald-500/20 rounded-full animate-pulse blur-xs"></div>
            <div className="absolute inset-[-20px] border border-cyan-500/10 rounded-full animate-spin" style={{ animationDuration: '40s' }}></div>
            
            {/* INCLINED NEON RINGS (SATURN-STYLE) */}
            <div className="absolute w-[120%] h-8 border-2 border-purple-500/50 rounded-full transform -rotate-[22deg] skew-x-12 animate-pulse shadow-[0_0_15px_rgba(168,85,247,0.4)]"></div>
            <div className="absolute w-[120%] h-8 border border-emerald-400/40 rounded-full transform -rotate-[22deg] skew-x-12 blur-xs"></div>
            
            {/* SPHERE LAYOUT (3D STYLED CSS PLANET) */}
            <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-gradient-to-tr from-[#09090B] via-[#111827] to-[#1F2937] border-4 border-emerald-500/40 overflow-hidden shadow-[inset_0_0_50px_rgba(16,185,129,0.3),0_0_50px_rgba(16,185,129,0.2)]">
              {/* PLANET CONTINENT VECTORS */}
              <div className="absolute top-[20%] left-[10%] w-16 h-12 rounded-full bg-emerald-500/10 blur-md"></div>
              <div className="absolute bottom-[30%] right-[15%] w-24 h-16 rounded-full bg-cyan-500/10 blur-lg"></div>
              <div className="absolute top-[50%] left-[40%] w-20 h-10 rounded-full bg-purple-500/5 blur-md"></div>
              
              {/* RADAR GRIDS */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.08)_1px,transparent_1px)] bg-[size:16px_16px]"></div>
            </div>

            {/* FLOATING HUD WIDGETS */}
            <div className="absolute top-4 -right-6 bg-gray-900/90 border border-gray-800 rounded-xl p-3 shadow-2xl animate-bounce" style={{ animationDuration: '6s' }}>
              <div className="flex items-center gap-2">
                <div className="p-1 rounded bg-amber-500/20 text-amber-400">
                  <Flame className="w-4 h-4 fill-amber-500" />
                </div>
                <div>
                  <div className="text-[9px] font-mono text-gray-500 uppercase">COMBO STREAK</div>
                  <div className="text-xs font-mono font-bold text-white">12-DAY SHADOW</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-8 -left-6 bg-gray-900/90 border border-gray-800 rounded-xl p-3 shadow-2xl animate-bounce" style={{ animationDuration: '8s', animationDelay: '1s' }}>
              <div className="flex items-center gap-2">
                <div className="p-1 rounded bg-cyan-500/20 text-cyan-400">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[9px] font-mono text-gray-500 uppercase">SHIELD HEALTH</div>
                  <div className="text-xs font-mono font-bold text-white">98% CALORIES</div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* CORE CAPABILITIES SECTION */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-gray-800/40">
        <div className="text-center space-y-3 mb-16">
          <span className="font-mono text-xs text-emerald-400 font-bold uppercase tracking-widest">[ CAPABILITY MATRIX ]</span>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Engineered for Peak Performance
          </h2>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            We combined game physics, behavioral psychology, and state-of-the-art tech. Check out the key gameplay systems:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* FEATURE 1 */}
          <div className="bg-[#111827]/40 hover:bg-[#111827]/80 border border-gray-800/80 hover:border-emerald-500/40 p-6 rounded-2xl transition duration-300 group space-y-4 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition duration-300">
              <Brain className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition">Routines Chronology</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Plan your entire day in military-grade time blocks. Drag and drop, duplicate, archive, and check off items easily.
            </p>
          </div>

          {/* FEATURE 2 */}
          <div className="bg-[#111827]/40 hover:bg-[#111827]/80 border border-gray-800/80 hover:border-cyan-500/40 p-6 rounded-2xl transition duration-300 group space-y-4 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition duration-300">
              <Trophy className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">Quest Guilds & Leagues</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Compete globally or with your school. Climb leagues from Bronze V up to Radiant Master. Receive exclusive avatar frames.
            </p>
          </div>

          {/* FEATURE 3 */}
          <div className="bg-[#111827]/40 hover:bg-[#111827]/80 border border-gray-800/80 hover:border-purple-500/40 p-6 rounded-2xl transition duration-300 group space-y-4 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition duration-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition">Gamified Economy</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Earn gold coins and diamond gems. Spend them on lucky spins or open high-tier chests for rare badges and secret custom titles.
            </p>
          </div>

          {/* FEATURE 4 */}
          <div className="bg-[#111827]/40 hover:bg-[#111827]/80 border border-gray-800/80 hover:border-yellow-500/40 p-6 rounded-2xl transition duration-300 group space-y-4 shadow-xl">
            <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-400 group-hover:scale-110 transition duration-300">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-yellow-300 transition">Built-in AI Coach</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              The AI Oracle tracks your analytics, spots high burnout days, predicts your consistency index, and proposes shifts.
            </p>
          </div>

        </div>
      </section>

      {/* CHARACTER EVOLUTION SHOWCASE */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-16 bg-gradient-to-b from-[#111827]/20 to-transparent border-t border-gray-800/40 rounded-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs text-yellow-500 font-bold uppercase tracking-widest">[ PROGRESSION LOOPS ]</span>
            <h2 className="text-3xl font-black text-white leading-tight">
              Evolve Your <br />
              <span className="text-transparent bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text">Life Character</span>
            </h2>
            <p className="text-gray-400 text-xs leading-relaxed">
              Watch your hero avatar evolve visually as you complete your routine. From a simple Student up to an Immortal Cosmic Legend. Customize badges and titles to reflect your specific grind path.
            </p>
            
            <div className="space-y-2 mt-4 font-mono text-[11px] text-gray-400">
              <div className="flex justify-between border-b border-gray-800 py-1.5">
                <span className="text-gray-300 font-bold">Lvl 1 → 9</span>
                <span className="text-amber-500 font-bold">Student Class</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 py-1.5">
                <span className="text-gray-300 font-bold">Lvl 10 → 24</span>
                <span className="text-emerald-400 font-bold">Warrior Class</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 py-1.5">
                <span className="text-gray-300 font-bold">Lvl 25 → 49</span>
                <span className="text-cyan-400 font-bold">Elite Guildmaster</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 py-1.5">
                <span className="text-gray-300 font-bold">Lvl 50+</span>
                <span className="text-purple-400 font-bold">Immortal Legend</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
            
            {/* STAGE 1 */}
            <div className="bg-[#111827]/60 border border-gray-800/80 p-4 rounded-2xl flex flex-col items-center text-center space-y-3 relative overflow-hidden group">
              <div className="absolute top-2 left-2 font-mono text-[9px] text-gray-500">STAGE 1</div>
              <div className="w-16 h-16 rounded-full border border-gray-700 bg-gray-800 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80" alt="Avatar Level 1" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-white">Student</div>
                <div className="text-[10px] text-gray-500 font-mono">Level 1 - 9</div>
              </div>
            </div>

            {/* STAGE 2 */}
            <div className="bg-[#111827]/60 border border-emerald-500/30 p-4 rounded-2xl flex flex-col items-center text-center space-y-3 relative overflow-hidden group shadow-[0_0_15px_rgba(16,185,129,0.05)]">
              <div className="absolute top-2 left-2 font-mono text-[9px] text-emerald-500">STAGE 2</div>
              <div className="w-16 h-16 rounded-full border-2 border-emerald-500 bg-gray-800 overflow-hidden relative shadow-[0_0_10px_rgba(16,185,129,0.3)]">
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80" alt="Avatar Level 10" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 border-2 border-emerald-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-emerald-400">Warrior</div>
                <div className="text-[10px] text-gray-500 font-mono">Level 10 - 24</div>
              </div>
            </div>

            {/* STAGE 3 */}
            <div className="bg-[#111827]/60 border border-purple-500/30 p-4 rounded-2xl flex flex-col items-center text-center space-y-3 relative overflow-hidden group col-span-2 sm:col-span-1 shadow-[0_0_15px_rgba(168,85,247,0.05)]">
              <div className="absolute top-2 left-2 font-mono text-[9px] text-purple-400">STAGE 3</div>
              <div className="w-16 h-16 rounded-full border-4 border-purple-500 bg-gray-800 overflow-hidden relative shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80" alt="Avatar Level 50" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-[-4px] border-2 border-dashed border-cyan-400 rounded-full animate-spin" style={{ animationDuration: '10s' }}></div>
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text">Immortal</div>
                <div className="text-[10px] text-gray-500 font-mono">Level 50+</div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-gray-800/80 bg-[#09090B] py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <span className="text-gray-300 font-extrabold text-sm tracking-wider">HABITVERSE</span>
            <span>© 2026</span>
          </div>
          <div className="flex gap-6">
            <a href="#features" className="hover:text-emerald-400 transition">SYSTEMS</a>
            <span className="opacity-30">|</span>
            <a href="#pricing" className="hover:text-cyan-400 transition">GUILD CONTRACTS</a>
            <span className="opacity-30">|</span>
            <a href="#faq" className="hover:text-purple-400 transition">FAQ</a>
          </div>
          <div>
            <span>COMMITTED TO THE GRIND</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
