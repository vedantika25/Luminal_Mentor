import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Lock, CheckCircle2, ChevronRight } from 'lucide-react';

interface LoginViewProps {
  onLogin: (username: string, avatar: string) => void;
}

export function LoginView({ onLogin }: LoginViewProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('');

  const avatars = [
    'https://picsum.photos/seed/avatar1/100/100',
    'https://picsum.photos/seed/avatar2/100/100',
    'https://picsum.photos/seed/avatar3/100/100',
    'https://picsum.photos/seed/avatar4/100/100',
    'https://picsum.photos/seed/avatar5/100/100',
    'https://picsum.photos/seed/avatar6/100/100',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password && selectedAvatar) {
      onLogin(username, selectedAvatar);
    }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="premium-card rounded-[40px] p-10 space-y-8 border-primary/20 bg-primary/5"
      >
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-headline font-extrabold text-on-surface">Neural Access</h2>
          <p className="text-slate-400 text-sm font-medium">Initialize your professional profile</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Select Avatar</label>
            <div className="grid grid-cols-3 gap-4">
              {avatars.map((url, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedAvatar(url)}
                  className={`relative w-full aspect-square rounded-2xl overflow-hidden border-2 transition-all ${
                    selectedAvatar === url ? 'border-primary ring-4 ring-primary/20' : 'border-white/5 grayscale hover:grayscale-0'
                  }`}
                >
                  <img src={url} alt={`Avatar ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  {selectedAvatar === url && (
                    <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-on-primary" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-surface-container-lowest text-on-surface rounded-xl pl-12 pr-4 py-4 border border-white/5 focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-on-surface-variant/40"
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-surface-container-lowest text-on-surface rounded-xl pl-12 pr-4 py-4 border border-white/5 focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-on-surface-variant/40"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!username || !password || !selectedAvatar}
            className="w-full py-4 rounded-2xl bg-primary text-on-primary font-bold font-headline shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create Profile
            <ChevronRight className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
