import React, { useState } from 'react';
import { Sparkles, Brain, GraduationCap, Flame, Moon, Utensils, Smile, Heart, CheckCircle2, AlertTriangle, Play, HelpCircle, Edit3, Trash2, Copy, Archive, Plus, ChevronUp, ChevronDown, Save, X, Activity } from 'lucide-react';
import { Routine, DailyLog } from '../types';
import { sound } from '../utils/audio';

interface RoutineTimelineProps {
  routines: Routine[];
  dailyLogs: Record<string, DailyLog>;
  onLogHabit: (routineId: string, status: DailyLog['status'], mood: DailyLog['mood'], energy: number, focus: number, notes: string) => void;
  onAddRoutine: (routine: Omit<Routine, 'id'>) => void;
  onEditRoutine: (id: string, updated: Partial<Routine>) => void;
  onDeleteRoutine: (id: string) => void;
}

export default function RoutineTimeline({
  routines,
  dailyLogs,
  onLogHabit,
  onAddRoutine,
  onEditRoutine,
  onDeleteRoutine
}: RoutineTimelineProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Create / Edit Routine Dialogs
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Selected routine for check-in log submission
  const [loggingId, setLoggingId] = useState<string | null>(null);
  const [logStatus, setLogStatus] = useState<DailyLog['status']>('complete');
  const [logMood, setLogMood] = useState<DailyLog['mood']>('energetic');
  const [logEnergy, setLogEnergy] = useState<number>(4);
  const [logFocus, setLogFocus] = useState<number>(4);
  const [logNotes, setLogNotes] = useState<string>('');

  // Form states for Add/Edit
  const [formTitle, setFormTitle] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formTime, setFormTime] = useState('08:00');
  const [formCategory, setFormCategory] = useState<Routine['category']>('Routine');
  const [formDifficulty, setFormDifficulty] = useState<Routine['difficulty']>('easy');
  const [formPriority, setFormPriority] = useState<Routine['priority']>('medium');
  const [formDuration, setFormDuration] = useState<number>(30);
  const [formTarget, setFormTarget] = useState('');
  const [formIcon, setFormIcon] = useState('Sparkles');

  const categories = ['All', 'Health', 'Mind', 'Work', 'Social', 'Routine'];

  // Sorting routines chronologically by time
  const filteredRoutines = routines
    .filter(r => !r.isArchived)
    .filter(r => selectedCategory === 'All' || r.category === selectedCategory)
    .sort((a, b) => a.time.localeCompare(b.time));

  const getIconComponent = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'brain': return <Brain className="w-4 h-4" />;
      case 'graduationcap': return <GraduationCap className="w-4 h-4" />;
      case 'flame': return <Flame className="w-4 h-4" />;
      case 'moon': return <Moon className="w-4 h-4" />;
      case 'utensils': return <Utensils className="w-4 h-4" />;
      case 'sparkles': return <Sparkles className="w-4 h-4" />;
      case 'heart': return <Heart className="w-4 h-4" />;
      default: return <Smile className="w-4 h-4" />;
    }
  };

  const getDifficultyXP = (diff: Routine['difficulty']) => {
    if (diff === 'hard') return '100 XP';
    if (diff === 'medium') return '50 XP';
    return '20 XP';
  };

  const handleOpenCheckIn = (rId: string, status: DailyLog['status']) => {
    sound.playClick();
    setLoggingId(rId);
    setLogStatus(status);
    setLogMood('energetic');
    setLogEnergy(4);
    setLogFocus(4);
    setLogNotes('');
  };

  const handleCheckInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loggingId) {
      sound.playSuccess();
      onLogHabit(loggingId, logStatus, logMood, logEnergy, logFocus, logNotes);
      setLoggingId(null);
    }
  };

  const handleOpenEdit = (routine: Routine) => {
    sound.playClick();
    setEditingId(routine.id);
    setFormTitle(routine.title);
    setFormDesc(routine.description);
    setFormTime(routine.time);
    setFormCategory(routine.category);
    setFormDifficulty(routine.difficulty);
    setFormPriority(routine.priority);
    setFormDuration(routine.duration);
    setFormTarget(routine.target);
    setFormIcon(routine.icon);
    setShowAddForm(true);
  };

  const handleSaveRoutine = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playSuccess();
    const data = {
      title: formTitle || 'New Action Routine',
      description: formDesc || 'Active task in queue.',
      time: formTime,
      category: formCategory,
      difficulty: formDifficulty,
      priority: formPriority,
      reminder: true,
      repeat: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      color: formCategory === 'Health' ? '#10B981' : (formCategory === 'Mind' ? '#3B82F6' : '#8B5CF6'),
      icon: formIcon,
      duration: formDuration,
      target: formTarget || 'Complete task'
    };

    if (editingId) {
      onEditRoutine(editingId, data);
    } else {
      onAddRoutine(data);
    }
    
    // reset form
    setShowAddForm(false);
    setEditingId(null);
    setFormTitle('');
    setFormDesc('');
    setFormTime('08:00');
  };

  const handleArchiveRoutine = (rId: string) => {
    sound.playClick();
    onEditRoutine(rId, { isArchived: true });
  };

  const handleDuplicateRoutine = (routine: Routine) => {
    sound.playClick();
    const { id, ...copiedData } = routine;
    onAddRoutine({
      ...copiedData,
      title: `${copiedData.title} (Clone)`
    });
  };

  return (
    <div className="space-y-6">
      
      {/* HEADER CONTROLS */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#111827]/60 border border-gray-800 p-4 rounded-2xl backdrop-blur-sm shadow-xl">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => { sound.playClick(); setSelectedCategory(cat); }}
              className={`px-3 py-1.5 rounded-lg border font-mono text-[10px] font-bold uppercase transition cursor-pointer ${
                selectedCategory === cat 
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                  : 'bg-transparent border-transparent text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            sound.playClick();
            setEditingId(null);
            setFormTitle('');
            setFormDesc('');
            setFormTime('08:00');
            setFormCategory('Routine');
            setFormDifficulty('easy');
            setFormPriority('medium');
            setFormDuration(30);
            setFormTarget('1 Session');
            setShowAddForm(true);
          }}
          className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-mono text-xs font-bold uppercase tracking-wider rounded-xl transition cursor-pointer shadow-lg shadow-emerald-500/10"
        >
          <Plus className="w-4 h-4" />
          <span>New Mission</span>
        </button>
      </div>

      {/* CORE TIMELINE */}
      <div className="relative border-l-2 border-gray-800/80 pl-6 sm:pl-8 space-y-6 ml-3">
        
        {filteredRoutines.length === 0 ? (
          <div className="text-center py-12 bg-[#111827]/40 border border-dashed border-gray-800 rounded-2xl p-6">
            <AlertTriangle className="w-8 h-8 text-yellow-500 mx-auto mb-2 animate-bounce" />
            <h3 className="font-mono text-xs font-bold text-gray-300 uppercase">NO ACTIVE ROUTINES FOUND</h3>
            <p className="text-gray-500 text-[10px] mt-1">Filters: [{selectedCategory}] League limits allow unlimited routines.</p>
          </div>
        ) : (
          filteredRoutines.map((routine, index) => {
            const today = new Date().toISOString().split('T')[0];
            const logId = `${today}-${routine.id}`;
            const routineLog = dailyLogs[logId];
            
            // Get Category Color
            const getCatBorder = (cat: string) => {
              switch(cat.toLowerCase()) {
                case 'health': return 'border-emerald-500 hover:shadow-emerald-950/20';
                case 'mind': return 'border-cyan-500 hover:shadow-cyan-950/20';
                case 'work': return 'border-yellow-500 hover:shadow-yellow-950/20';
                case 'social': return 'border-red-500 hover:shadow-red-950/20';
                default: return 'border-purple-500 hover:shadow-purple-950/20';
              }
            };

            const getLogColorClass = (status: DailyLog['status']) => {
              switch (status) {
                case 'complete': return 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]';
                case 'skipped': return 'bg-gray-500/10 border-gray-500 text-gray-400';
                case 'late': return 'bg-yellow-500/10 border-yellow-500 text-yellow-400';
                case 'partial': return 'bg-cyan-500/10 border-cyan-500 text-cyan-400';
                default: return 'bg-rose-500/10 border-rose-500 text-rose-400';
              }
            };

            return (
              <div key={routine.id} className="relative group">
                
                {/* TIMELINE CONNECTOR DOT */}
                <div className={`absolute -left-[35px] sm:-left-[43px] top-4 w-4 h-4 rounded-full border-4 bg-[#09090B] z-10 transition duration-300 ${
                  routineLog ? 'border-emerald-500 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'border-gray-700'
                }`}></div>

                {/* ROUTINE CARD */}
                <div className={`bg-[#111827]/60 hover:bg-[#111827]/95 border-l-4 ${getCatBorder(routine.category)} border-y border-r border-gray-800 rounded-xl p-4 transition duration-300 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden`}>
                  
                  {/* METRIC GLOW */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"></div>

                  <div className="flex items-start gap-3.5">
                    
                    {/* ICON / TIME RADAR */}
                    <div className="flex flex-col items-center flex-shrink-0">
                      <span className="font-mono text-xs font-black text-white tracking-wider bg-gray-800/80 px-2 py-0.5 rounded-md mb-2">
                        {routine.time}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-[#09090B] border border-gray-800 flex items-center justify-center text-gray-400 group-hover:text-white transition duration-300 shadow-inner">
                        {getIconComponent(routine.icon)}
                      </div>
                    </div>

                    {/* CONTENT & LABELS */}
                    <div className="space-y-1 text-left">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-extrabold text-white tracking-tight">{routine.title}</h4>
                        <span className="text-[9px] font-mono font-bold bg-[#09090B] px-2 py-0.5 border border-gray-800 text-gray-400 rounded">
                          {routine.category.toUpperCase()}
                        </span>
                        <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                          routine.difficulty === 'hard' ? 'text-red-400 bg-red-950/20' : (routine.difficulty === 'medium' ? 'text-yellow-400 bg-yellow-950/20' : 'text-emerald-400 bg-emerald-950/20')
                        }`}>
                          {getDifficultyXP(routine.difficulty)}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-400 leading-relaxed max-w-xl">{routine.description}</p>
                      
                      <div className="flex items-center gap-4 text-[10px] font-mono text-gray-500 pt-1.5">
                        <span className="flex items-center gap-1">⏱️ {routine.duration} MINS</span>
                        <span className="flex items-center gap-1">🎯 TARGET: {routine.target}</span>
                      </div>
                    </div>

                  </div>

                  {/* INTERACTIVE ACTIONS */}
                  <div className="flex flex-wrap items-center justify-start md:justify-end gap-2.5 border-t md:border-t-0 border-gray-800/50 pt-3 md:pt-0">
                    
                    {routineLog ? (
                      <div className={`flex items-center gap-1 px-3 py-1.5 border rounded-xl font-mono text-[10px] font-bold uppercase select-none ${getLogColorClass(routineLog.status)}`}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{routineLog.status}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenCheckIn(routine.id, 'complete')}
                          className="px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-black border border-emerald-500/30 font-mono text-[9px] font-extrabold uppercase rounded-lg transition cursor-pointer"
                        >
                          Complete
                        </button>
                        <button
                          onClick={() => handleOpenCheckIn(routine.id, 'partial')}
                          className="px-2 py-1.5 bg-cyan-500/10 hover:bg-cyan-500 text-cyan-400 hover:text-black border border-cyan-500/20 font-mono text-[9px] font-extrabold uppercase rounded-lg transition cursor-pointer"
                        >
                          Partial
                        </button>
                        <button
                          onClick={() => handleOpenCheckIn(routine.id, 'skipped')}
                          className="px-2 py-1.5 bg-gray-800/60 hover:bg-gray-700 text-gray-400 hover:text-white border border-gray-800 font-mono text-[9px] font-extrabold uppercase rounded-lg transition cursor-pointer"
                        >
                          Skip
                        </button>
                      </div>
                    )}

                    {/* HUD DROPDOWN CONFIG */}
                    <div className="flex items-center gap-1 ml-2">
                      <button 
                        onClick={() => handleOpenEdit(routine)}
                        className="p-1.5 bg-gray-800/40 hover:bg-gray-800 text-gray-400 hover:text-white rounded-lg transition cursor-pointer"
                        title="Edit Action"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleDuplicateRoutine(routine)}
                        className="p-1.5 bg-gray-800/40 hover:bg-gray-800 text-gray-400 hover:text-white rounded-lg transition cursor-pointer"
                        title="Clone Mission"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => handleArchiveRoutine(routine.id)}
                        className="p-1.5 bg-gray-800/40 hover:bg-gray-800 text-gray-400 hover:text-white rounded-lg transition cursor-pointer"
                        title="Archive Action"
                      >
                        <Archive className="w-3.5 h-3.5" />
                      </button>
                      <button 
                        onClick={() => {
                          sound.playClick();
                          if(confirm("Confirm deletion of this routine blueprint?")) {
                            onDeleteRoutine(routine.id);
                          }
                        }}
                        className="p-1.5 bg-gray-800/40 hover:bg-rose-950/30 text-gray-500 hover:text-rose-400 rounded-lg transition cursor-pointer"
                        title="Delete Permanently"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>

                </div>

              </div>
            );
          })
        )}

      </div>

      {/* CHECK-IN LOG MODAL (MOOD / ENERGY / NOTES SECTOR) */}
      {loggingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#111827] border border-gray-800 rounded-3xl p-6 shadow-2xl relative">
            <button 
              onClick={() => { sound.playClick(); setLoggingId(null); }}
              className="absolute top-4 right-4 p-1.5 bg-[#09090B] border border-gray-800 text-gray-400 hover:text-white rounded-lg transition"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-widest mb-4">
              [ TRANSMISSION LOG ENTRY ]
            </h3>

            <form onSubmit={handleCheckInSubmit} className="space-y-4">
              
              {/* CURRENT MOOD */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono text-gray-400 uppercase">Mind Mood Status</label>
                <div className="grid grid-cols-5 gap-1.5 text-center">
                  {(['energetic', 'happy', 'neutral', 'tired', 'sad'] as const).map(mood => (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => { sound.playClick(); setLogMood(mood); }}
                      className={`py-2 rounded-xl border font-mono text-[9px] font-bold uppercase transition ${
                        logMood === mood 
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]' 
                          : 'bg-[#09090B] border-gray-800 text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      <div className="text-sm mb-1">
                        {mood === 'energetic' ? '⚡' : (mood === 'happy' ? '😊' : (mood === 'neutral' ? '😐' : (mood === 'tired' ? '🥱' : '😢')))}
                      </div>
                      <span>{mood}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* DIALS: ENERGY & FOCUS */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Energy Level: {logEnergy}/5</label>
                  <input 
                    type="range" 
                    min={1} 
                    max={5} 
                    value={logEnergy}
                    onChange={(e) => setLogEnergy(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-gray-600">
                    <span>DRAINED</span>
                    <span>BURSTING</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Focus Factor: {logFocus}/5</label>
                  <input 
                    type="range" 
                    min={1} 
                    max={5} 
                    value={logFocus}
                    onChange={(e) => setLogFocus(Number(e.target.value))}
                    className="w-full accent-cyan-500"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-gray-600">
                    <span>HAZY</span>
                    <span>LASER</span>
                  </div>
                </div>
              </div>

              {/* LOG ENTRIES */}
              <div className="space-y-1">
                <label className="block text-[10px] font-mono text-gray-400 uppercase">Mission Notes / Obstacles</label>
                <textarea
                  placeholder="Record insights, focus barriers, or lesson logs..."
                  rows={3}
                  value={logNotes}
                  onChange={(e) => setLogNotes(e.target.value)}
                  className="w-full bg-[#09090B] border border-gray-800 focus:border-emerald-500 rounded-xl p-3 text-xs font-mono text-gray-200 outline-none resize-none transition"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-mono font-black text-xs uppercase tracking-widest rounded-xl transition cursor-pointer shadow-lg shadow-emerald-500/10"
              >
                COMMIT LOG ENTRY
              </button>

            </form>
          </div>
        </div>
      )}

      {/* CREATE / EDIT DIALOG */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#111827] border border-gray-800 rounded-3xl p-6 shadow-2xl relative">
            <button 
              onClick={() => {
                sound.playClick();
                setShowAddForm(false);
                setEditingId(null);
              }}
              className="absolute top-4 right-4 p-1.5 bg-[#09090B] border border-gray-800 text-gray-400 hover:text-white rounded-lg transition"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest mb-4">
              {editingId ? '[ EDIT ACTION ROUTINE ]' : '[ DEPLOY NEW ROUTINE MISSION ]'}
            </h3>

            <form onSubmit={handleSaveRoutine} className="space-y-4">
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Mission Title</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Wake Up & Grind"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-xs font-mono text-gray-200 outline-none transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Target Time</label>
                  <input 
                    type="time" 
                    required
                    value={formTime}
                    onChange={(e) => setFormTime(e.target.value)}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 rounded-xl py-2 px-3.5 text-xs font-mono text-gray-200 outline-none transition"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-mono text-gray-400 uppercase">Mission Description</label>
                <textarea 
                  required
                  placeholder="Review material, eliminate triggers, maintain focus."
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 rounded-xl p-3 text-xs font-mono text-gray-200 outline-none resize-none transition"
                  rows={2}
                ></textarea>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as Routine['category'])}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 rounded-xl py-2.5 px-2 text-xs font-mono text-gray-300 outline-none"
                  >
                    {categories.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Difficulty</label>
                  <select
                    value={formDifficulty}
                    onChange={(e) => setFormDifficulty(e.target.value as Routine['difficulty'])}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 rounded-xl py-2.5 px-2 text-xs font-mono text-gray-300 outline-none"
                  >
                    <option value="easy">Easy (20xp)</option>
                    <option value="medium">Medium (50xp)</option>
                    <option value="hard">Hard (100xp)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Est. Duration</label>
                  <input 
                    type="number" 
                    required
                    min={1}
                    value={formDuration}
                    onChange={(e) => setFormDuration(Number(e.target.value))}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-xs font-mono text-gray-200 outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Daily Target Unit</label>
                  <input 
                    type="text" 
                    required
                    placeholder="90 mins focus"
                    value={formTarget}
                    onChange={(e) => setFormTarget(e.target.value)}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 rounded-xl py-2.5 px-3.5 text-xs font-mono text-gray-200 outline-none transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Holo Icon</label>
                  <select
                    value={formIcon}
                    onChange={(e) => setFormIcon(e.target.value)}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 rounded-xl py-2.5 px-2 text-xs font-mono text-gray-300 outline-none"
                  >
                    <option value="Brain">Brain 🧠</option>
                    <option value="GraduationCap">Graduation Cap 🎓</option>
                    <option value="Flame">Flame 🔥</option>
                    <option value="Moon">Moon 🌙</option>
                    <option value="Utensils">Utensils 🍴</option>
                    <option value="Sparkles">Sparkles ✨</option>
                    <option value="Heart">Heart ❤️</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-mono font-black text-xs uppercase tracking-widest rounded-xl transition cursor-pointer shadow-lg shadow-emerald-500/10"
              >
                {editingId ? 'COMMIT MISSION MODIFICATION' : 'DEPLOY ACTIVE MISSION'}
              </button>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
