import React, { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Trophy, Star, Moon, AlertCircle, Sparkles, Smile, MessageSquare } from 'lucide-react';
import { DayStats } from '../types';

interface CalendarViewProps {
  calendarData: Record<string, DayStats>;
  onUpdateDayStats: (date: string, stats: Partial<DayStats>) => void;
}

export default function CalendarView({ calendarData, onUpdateDayStats }: CalendarViewProps) {
  const months = [
    { name: 'July 2026', index: 6, startDay: 3, days: 31 }, // July starts on Wednesday (0=Sun, 1=Mon, 2=Tue, 3=Wed)
    { name: 'August 2026', index: 7, startDay: 6, days: 31 },
    { name: 'September 2026', index: 8, startDay: 2, days: 30 },
    { name: 'October 2026', index: 9, startDay: 4, days: 31 },
    { name: 'November 2026', index: 10, startDay: 0, days: 30 },
    { name: 'December 2026', index: 11, startDay: 2, days: 10 } // Cuts off at Dec 10
  ];

  const [activeMonthIdx, setActiveMonthIdx] = useState(0); // Default to July
  const activeMonth = months[activeMonthIdx];

  const [selectedDay, setSelectedDay] = useState<string>('2026-07-05');
  const [sleepInput, setSleepInput] = useState<number>(7.5);
  const [moodInput, setMoodInput] = useState<'happy' | 'neutral' | 'sad' | 'energetic' | 'tired' | ''>('energetic');
  const [notesInput, setNotesInput] = useState<string>('');

  const currentStats = calendarData[selectedDay] || {
    date: selectedDay,
    completionRate: 0,
    xpEarned: 0,
    missedHabits: 0,
    perfectDay: false,
    notes: '',
    mood: '',
    sleepHours: 7.0
  };

  const handleDaySelect = (dateStr: string) => {
    setSelectedDay(dateStr);
    const dayStats = calendarData[dateStr];
    if (dayStats) {
      setSleepInput(dayStats.sleepHours || 7.0);
      setMoodInput(dayStats.mood || 'neutral');
      setNotesInput(dayStats.notes || '');
    } else {
      setSleepInput(7.0);
      setMoodInput('neutral');
      setNotesInput('');
    }
  };

  const handleUpdateStatsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateDayStats(selectedDay, {
      sleepHours: sleepInput,
      mood: moodInput,
      notes: notesInput
    });
    alert(`Day analytics synchronized for ${selectedDay}!`);
  };

  // Generate date array for active month
  const getDaysArray = () => {
    const daysArr = [];
    // Padding for start day
    for (let i = 0; i < activeMonth.startDay; i++) {
      daysArr.push(null);
    }
    // Month days
    for (let i = 1; i <= activeMonth.days; i++) {
      const dayStr = i < 10 ? `0${i}` : `${i}`;
      const monthNum = activeMonth.index + 1;
      const monthStr = monthNum < 10 ? `0${monthNum}` : `${monthNum}`;
      daysArr.push(`2026-${monthStr}-${dayStr}`);
    }
    return daysArr;
  };

  const daysGrid = getDaysArray();

  const getDayColorClass = (stats?: DayStats) => {
    if (!stats || stats.completionRate === 0) return 'bg-[#111827]/40 border-gray-800 text-gray-600';
    if (stats.perfectDay || stats.completionRate === 100) {
      return 'bg-gradient-to-tr from-amber-500/20 to-yellow-500/10 border-yellow-500/60 text-yellow-300 shadow-[0_0_12px_rgba(234,179,8,0.2)] animate-pulse';
    }
    if (stats.completionRate >= 80) {
      return 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.15)]';
    }
    if (stats.completionRate >= 50) {
      return 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300';
    }
    return 'bg-purple-500/10 border-purple-500/30 text-purple-400';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* LEFT COLUMN: THE INTERACTIVE MONTH GRID */}
      <div className="lg:col-span-8 bg-[#111827]/60 border border-gray-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden backdrop-blur-sm flex flex-col justify-between">
        
        <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-emerald-500/10 rounded-lg text-emerald-400 border border-emerald-500/20">
              <Calendar className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-sm tracking-tight uppercase">ROUTINE STARMAP</h3>
              <p className="text-[10px] font-mono text-gray-500 uppercase">Interactive Navigation Ledger</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveMonthIdx(prev => Math.max(0, prev - 1))}
              disabled={activeMonthIdx === 0}
              className="p-1.5 bg-[#09090B] border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white rounded-lg transition disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs font-black text-white px-2.5 min-w-[100px] text-center">
              {activeMonth.name.toUpperCase()}
            </span>
            <button
              onClick={() => setActiveMonthIdx(prev => Math.min(months.length - 1, prev + 1))}
              disabled={activeMonthIdx === months.length - 1}
              className="p-1.5 bg-[#09090B] border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white rounded-lg transition disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CALENDAR MONTH HEADER */}
        <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 py-1 bg-[#09090B]/30 rounded-lg">
          <span>Sun</span>
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
        </div>

        {/* DAYS GRID */}
        <div className="grid grid-cols-7 gap-1.5 text-center">
          {daysGrid.map((dateStr, idx) => {
            if (!dateStr) {
              return <div key={`empty-${idx}`} className="aspect-square bg-transparent"></div>;
            }

            const dayNum = parseInt(dateStr.split('-')[2]);
            const dayStats = calendarData[dateStr];
            const isSelected = selectedDay === dateStr;

            return (
              <button
                key={dateStr}
                onClick={() => handleDaySelect(dateStr)}
                className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-1 relative transition group cursor-pointer ${getDayColorClass(dayStats)} ${
                  isSelected ? 'ring-2 ring-emerald-400 border-emerald-400 scale-102 shadow-[0_0_15px_rgba(52,211,153,0.3)] z-10' : ''
                }`}
              >
                <span className="text-[10px] sm:text-xs font-mono font-black">{dayNum}</span>
                {dayStats && dayStats.completionRate > 0 && (
                  <div className="hidden sm:flex flex-col items-center mt-0.5 font-mono text-[7px] leading-none text-gray-400">
                    <span>{dayStats.completionRate}%</span>
                    <span className="text-yellow-400 font-extrabold text-[6px]">+{dayStats.xpEarned}XP</span>
                  </div>
                )}
                
                {/* PERFECT DAY AWARD OR COGNITIVE RIPPLE */}
                {dayStats?.perfectDay && (
                  <span className="absolute top-1 right-1 text-[8px] text-yellow-400 animate-pulse">⭐</span>
                )}
              </button>
            );
          })}
        </div>

        {/* LEGEND DIAGRAM */}
        <div className="flex flex-wrap gap-4 items-center justify-center font-mono text-[9px] text-gray-500 mt-6 pt-4 border-t border-gray-800/60">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-[#111827]/40 border border-gray-800"></span>
            <span>Uncharted / Idle</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-purple-500/10 border border-purple-500/30"></span>
            <span>Log initiated</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-cyan-500/15 border border-cyan-500/40"></span>
            <span>Completion 50%+</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-emerald-500/20 border border-emerald-500/50"></span>
            <span>Completion 80%+</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded bg-amber-500/20 border border-yellow-500/60 text-yellow-400">⭐</span>
            <span>100% Perfect Day</span>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: DETAILS DRAWER & FORM FOR SLEEP/MOOD LOGGING */}
      <div className="lg:col-span-4 space-y-4">
        
        {/* SUMMARY CARD */}
        <div className="bg-[#111827]/60 border border-gray-800 rounded-2xl p-5 backdrop-blur-sm shadow-xl space-y-4 text-left">
          <div className="flex items-center gap-2 text-white border-b border-gray-800 pb-3">
            <Trophy className="w-4 h-4 text-yellow-500" />
            <h4 className="font-mono text-xs font-black uppercase tracking-wider">
              {selectedDay === '2026-07-05' ? 'TODAY STATUS' : `DATE LEDGER: ${selectedDay}`}
            </h4>
          </div>

          {/* QUICK DETAILS */}
          <div className="space-y-3 font-mono text-xs text-gray-300">
            
            {/* Completion Rate circle indicator */}
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Completion Index:</span>
              <span className={`font-black ${currentStats.completionRate >= 80 ? 'text-emerald-400' : 'text-cyan-400'}`}>
                {currentStats.completionRate}%
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-400">Total XP Claimed:</span>
              <span className="text-yellow-400 font-extrabold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 fill-current" />
                +{currentStats.xpEarned} XP
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-400">Perfect Day Flag:</span>
              <span className={currentStats.perfectDay ? 'text-yellow-400 font-bold' : 'text-gray-500'}>
                {currentStats.perfectDay ? 'ACTIVE [ ⭐ ]' : 'INACTIVE'}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-400">Missed Routines:</span>
              <span className={currentStats.missedHabits > 0 ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                {currentStats.missedHabits} SECURED
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-400">Sleep Record:</span>
              <span className="text-cyan-400 font-bold flex items-center gap-1">
                <Moon className="w-3.5 h-3.5" />
                {currentStats.sleepHours || 7} Hours
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-400">Cognitive Mood:</span>
              <span className="text-purple-400 font-bold flex items-center gap-1 capitalize">
                <Smile className="w-3.5 h-3.5" />
                {currentStats.mood || 'Unlogged'}
              </span>
            </div>

          </div>

          {/* HISTORIC NOTES */}
          {currentStats.notes && (
            <div className="p-3 bg-[#09090B] border border-gray-800 rounded-xl space-y-1">
              <span className="text-[9px] font-mono text-gray-500 uppercase flex items-center gap-1">
                <MessageSquare className="w-3 h-3" />
                Mission Notes
              </span>
              <p className="text-[11px] font-mono text-gray-300 leading-relaxed italic">{currentStats.notes}</p>
            </div>
          )}

        </div>

        {/* INPUT LEDGER: LOG MOOD AND SLEEP HOURS FOR THAT SPECIFIC DAY */}
        <div className="bg-[#111827]/60 border border-gray-800 rounded-2xl p-5 backdrop-blur-sm shadow-xl text-left">
          <div className="flex items-center gap-2 text-white border-b border-gray-800 pb-3 mb-4">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <h4 className="font-mono text-xs font-black uppercase tracking-wider">LOG METRIC DRILLS</h4>
          </div>

          <form onSubmit={handleUpdateStatsSubmit} className="space-y-4">
            
            {/* SLEEP SLIDER */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 uppercase">
                <span>Sleep Duration</span>
                <span className="text-cyan-400 font-bold">{sleepInput} hrs</span>
              </div>
              <input 
                type="range" 
                min={4} 
                max={12} 
                step={0.5}
                value={sleepInput}
                onChange={(e) => setSleepInput(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>

            {/* MOOD DROPDOWN */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono text-gray-400 uppercase">Daily Brain Mood</label>
              <select
                value={moodInput}
                onChange={(e) => setMoodInput(e.target.value as any)}
                className="w-full bg-[#09090B] border border-gray-800 focus:border-emerald-500 rounded-xl py-2.5 px-3.5 text-xs font-mono text-gray-300 outline-none"
              >
                <option value="energetic">Energetic (⚡)</option>
                <option value="happy">Happy (😊)</option>
                <option value="neutral">Neutral (😐)</option>
                <option value="tired">Tired (🥱)</option>
                <option value="sad">Sad (😢)</option>
              </select>
            </div>

            {/* EXPAND NOTES */}
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono text-gray-400 uppercase">End-of-day Journal Log</label>
              <textarea
                placeholder="How was the grind today? Propose dynamic changes..."
                rows={2}
                value={notesInput}
                onChange={(e) => setNotesInput(e.target.value)}
                className="w-full bg-[#09090B] border border-gray-800 focus:border-emerald-500 rounded-xl p-3 text-xs font-mono text-gray-200 outline-none resize-none transition"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 hover:from-emerald-500 hover:to-cyan-500 hover:text-black border border-emerald-500 text-emerald-400 font-mono font-black text-xs uppercase tracking-widest rounded-xl transition cursor-pointer"
            >
              SYNCHRONIZE LEDGER
            </button>

          </form>
        </div>

      </div>

    </div>
  );
}
