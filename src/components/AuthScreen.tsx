import React, { useState } from 'react';
import { Gamepad2, ArrowRight, Shield, Sparkles, Key, Mail, Lock, User, Compass, Globe, Award, HelpCircle } from 'lucide-react';
import { UserProfile } from '../types';
import { DEFAULT_PROFILE } from '../data/mockData';

interface AuthScreenProps {
  onLoginSuccess: (profile: UserProfile) => void;
}

export default function AuthScreen({ onLoginSuccess }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showForgot, setShowForgot] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  
  // Form values
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [school, setSchool] = useState('');
  const [country, setCountry] = useState('India');
  const [selectedAvatar, setSelectedAvatar] = useState('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80');
  const [selectedClass, setSelectedClass] = useState('Student');
  
  // OTP variables
  const [otpCode, setOtpCode] = useState('');

  const avatarPresets = [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
    'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&h=150&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  ];

  const classPresets = [
    { id: 'Student', desc: 'Focuses on deep academic study and cognitive mastery.', icon: BookOpenIcon },
    { id: 'Warrior', desc: 'Prioritizes heavy athletic discipline and health streaks.', icon: Sparkles },
    { id: 'Mage-of-Mind', desc: 'Excels at mental clarity, sleep cycles, and daily reviews.', icon: Shield }
  ];

  function BookOpenIcon() {
    return <Sparkles className="w-4 h-4 text-emerald-400" />;
  }

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (showForgot) {
      alert("Verification Code dispatched. Check your transmission feed.");
      setShowOTP(true);
      setShowForgot(false);
      return;
    }
    
    if (showOTP) {
      alert("OTP Verified. Hero Synchronized.");
      const mockProfile: UserProfile = {
        ...DEFAULT_PROFILE,
        username: username || 'ApexHero',
        email: email || 'r13041587@gmail.com',
        school: school || 'IIT Bombay',
        country: country || 'India',
        avatarUrl: selectedAvatar,
        selectedTitle: selectedClass,
        unlockedTitles: ['Student', selectedClass]
      };
      onLoginSuccess(mockProfile);
      return;
    }

    // Default fast sign in/up logic
    const mockProfile: UserProfile = {
      ...DEFAULT_PROFILE,
      username: username || DEFAULT_PROFILE.username,
      email: email || DEFAULT_PROFILE.email,
      school: school || DEFAULT_PROFILE.school,
      country: country || DEFAULT_PROFILE.country,
      avatarUrl: selectedAvatar,
      selectedTitle: selectedClass,
      unlockedTitles: ['Student', selectedClass]
    };
    
    onLoginSuccess(mockProfile);
  };

  const handleGoogleLogin = () => {
    // Real looking Google login simulation
    onLoginSuccess(DEFAULT_PROFILE);
  };

  return (
    <div className="min-h-screen bg-[#09090B] flex items-center justify-center px-4 py-8 relative overflow-hidden font-sans">
      
      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none"></div>

      {/* GLOWING AUTH CARD */}
      <div className="relative w-full max-w-xl bg-[#111827]/80 border border-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md z-10">
        
        {/* LOGO */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center font-black text-black">
              H
            </div>
            <span className="font-mono text-lg tracking-widest font-extrabold text-white">
              HABIT<span className="text-emerald-400">VERSE</span>
            </span>
          </div>
          <p className="text-gray-400 text-xs font-mono uppercase tracking-widest">
            {showForgot ? 'HERO RECOVERY BEACON' : (showOTP ? 'VERIFICATION GARRISON' : 'COGNITIVE SYSTEM LOGIN')}
          </p>
        </div>

        {/* FORMS */}
        <form onSubmit={handleAuthSubmit} className="space-y-5">
          
          {showForgot && (
            <>
              <div className="space-y-1">
                <label className="block text-[10px] font-mono text-gray-400 uppercase">Emergency Recovery Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                  <input 
                    type="email" 
                    required
                    placeholder="name@university.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl py-2.5 pl-10 pr-4 text-xs font-mono text-gray-200 outline-none transition"
                  />
                </div>
              </div>
            </>
          )}

          {showOTP && (
            <>
              <div className="space-y-2 text-center">
                <p className="text-xs text-emerald-400 font-mono animate-pulse">
                  Transmission dispatched to {email || 'registered address'}.
                </p>
                <div className="space-y-1 text-left">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Secure 6-Digit OTP</label>
                  <div className="relative">
                    <Key className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input 
                      type="text" 
                      required
                      placeholder="123456"
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full bg-[#09090B] border border-gray-800 focus:border-emerald-500 rounded-xl py-2.5 pl-10 pr-4 text-xs font-mono text-gray-200 text-center tracking-widest outline-none transition"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {!showForgot && !showOTP && (
            <>
              {/* IF SIGNUP, SHOW AVATAR AND USER DETAILS */}
              {!isLogin && (
                <div className="space-y-4 border-b border-gray-800/60 pb-5 mb-5">
                  
                  {/* SELECT STARTER CHARACTER CLASS */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono text-gray-400 uppercase">Select Starter Class</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {classPresets.map(preset => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setSelectedClass(preset.id)}
                          className={`p-3 rounded-xl border text-left flex flex-col justify-between transition h-24 ${
                            selectedClass === preset.id 
                              ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                              : 'bg-[#09090B] border-gray-800 text-gray-400'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 font-mono text-[11px] font-black uppercase">
                            <preset.icon />
                            <span>{preset.id}</span>
                          </div>
                          <span className="text-[9px] text-gray-500 leading-tight">{preset.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* CHOOSE SYSTEM AVATAR */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono text-gray-400 uppercase">Aesthetic Holo-Avatar</label>
                    <div className="flex gap-3 justify-center sm:justify-start">
                      {avatarPresets.map((avatar, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedAvatar(avatar)}
                          className={`w-11 h-11 rounded-xl border-2 overflow-hidden transition ${
                            selectedAvatar === avatar ? 'border-cyan-400 scale-110 shadow-lg shadow-cyan-400/25' : 'border-gray-800'
                          }`}
                        >
                          <img src={avatar} alt={`Avatar ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* USERNAME & SCHOOL */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-gray-400 uppercase">Hero Codename</label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                        <input 
                          type="text" 
                          required
                          placeholder="ApexShadow"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 rounded-xl py-2.5 pl-10 pr-4 text-xs font-mono text-gray-200 outline-none transition"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-mono text-gray-400 uppercase">Guild / School</label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                        <input 
                          type="text" 
                          required
                          placeholder="IIT Bombay"
                          value={school}
                          onChange={(e) => setSchool(e.target.value)}
                          className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 rounded-xl py-2.5 pl-10 pr-4 text-xs font-mono text-gray-200 outline-none transition"
                        />
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* CORE LOGIN/SIGNUP FIELDS */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="block text-[10px] font-mono text-gray-400 uppercase">Hero Email Node</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input 
                      type="email" 
                      required
                      placeholder="name@university.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 rounded-xl py-2.5 pl-10 pr-4 text-xs font-mono text-gray-200 outline-none transition"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between">
                    <label className="block text-[10px] font-mono text-gray-400 uppercase">Holo-Key Cipher</label>
                    {isLogin && (
                      <button 
                        type="button" 
                        onClick={() => setShowForgot(true)}
                        className="text-[9px] font-mono text-cyan-400 hover:underline hover:text-cyan-300"
                      >
                        LOST CIPHER?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                    <input 
                      type="password" 
                      required
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#09090B] border border-gray-800 focus:border-cyan-500 rounded-xl py-2.5 pl-10 pr-4 text-xs font-mono text-gray-200 outline-none transition"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-black font-mono font-black text-xs uppercase tracking-widest rounded-xl transition cursor-pointer shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2"
          >
            <span>
              {showForgot ? 'REQUEST RESET KEY' : (showOTP ? 'VERIFY CYCLER CODES' : (isLogin ? 'INITIALIZE GAME CHASSIS' : 'SPAWN LIFE AVATAR'))}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* GOOGLE LOGIN / OAUTH ALTERNATIVE */}
          {!showForgot && !showOTP && (
            <div className="space-y-4 pt-2">
              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-gray-800/80"></div>
                <span className="flex-shrink mx-4 text-[9px] font-mono text-gray-500">OR ENGAGE SECONDARY PROXY</span>
                <div className="flex-grow border-t border-gray-800/80"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full py-2.5 bg-[#09090B] hover:bg-[#111827] border border-gray-800 hover:border-gray-700 text-gray-300 text-xs font-mono font-semibold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="text-sm">🌐</span>
                <span>SYNC GOOGLE OAUTH IDENTITY</span>
              </button>
            </div>
          )}

          {/* TOGGLE */}
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => {
                if (showForgot || showOTP) {
                  setShowForgot(false);
                  setShowOTP(false);
                } else {
                  setIsLogin(!isLogin);
                }
              }}
              className="text-[10px] font-mono text-gray-400 hover:text-white underline uppercase tracking-wider"
            >
              {showForgot || showOTP ? 'RETURN TO BASE COMMUNICATOR' : (isLogin ? 'No Avatar Chassis? Spawn New' : 'Synchronized Already? Mount Chassis')}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
