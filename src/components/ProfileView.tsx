import React from 'react';
import { motion } from 'motion/react';
import { User, Mail, MapPin, Briefcase, Award, Edit3, LogOut } from 'lucide-react';

interface ProfileViewProps {
  user: {
    username: string;
    avatar: string;
  };
  onLogout: () => void;
}

export function ProfileView({ user, onLogout }: ProfileViewProps) {
  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row items-center gap-8">
        <div className="relative group">
          <div className="w-32 h-32 rounded-[40px] overflow-hidden ring-4 ring-primary/20 ring-offset-4 ring-offset-background">
            <img 
              src={user.avatar} 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <button className="absolute -bottom-2 -right-2 p-3 rounded-2xl bg-primary text-on-primary shadow-lg hover:scale-110 transition-transform">
            <Edit3 className="w-4 h-4" />
          </button>
        </div>
        
        <div className="text-center md:text-left space-y-2 flex-1">
          <h2 className="text-4xl font-headline font-extrabold text-on-surface">{user.username}</h2>
          <p className="text-slate-400 font-medium flex items-center justify-center md:justify-start gap-2">
            <Mail className="w-4 h-4" />
            {user.username.toLowerCase().replace(/\s+/g, '.')}@neural.io
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-xs font-bold text-slate-400">
              <MapPin className="w-3 h-3 text-secondary" />
              Global Remote
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-xs font-bold text-slate-400">
              <Briefcase className="w-3 h-3 text-primary" />
              Lvl 4 Insight
            </div>
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="px-6 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest hover:bg-red-500/20 transition-all flex items-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="premium-card rounded-3xl p-10 space-y-6"
        >
          <h3 className="text-2xl font-headline font-extrabold text-on-surface flex items-center gap-3">
            <Award className="w-6 h-6 text-secondary" />
            Achievements
          </h3>
          <div className="space-y-4">
            {[
              { title: 'Neural Pioneer', date: 'Oct 2025', desc: 'First 1000 users of Luminal' },
              { title: 'Skill Synthesizer', date: 'Nov 2025', desc: 'Completed 5 Skill Lab modules' },
              { title: 'Market Aligned', date: 'Dec 2025', desc: 'Reached 90% market alignment score' }
            ].map((ach) => (
              <div key={ach.title} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex justify-between items-center">
                <div>
                  <h4 className="font-headline font-bold text-sm text-on-surface">{ach.title}</h4>
                  <p className="text-xs text-slate-500">{ach.desc}</p>
                </div>
                <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{ach.date}</span>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="premium-card rounded-3xl p-10 space-y-6"
        >
          <h3 className="text-2xl font-headline font-extrabold text-on-surface flex items-center gap-3">
            <User className="w-6 h-6 text-primary" />
            Bio & Vision
          </h3>
          <p className="text-slate-400 leading-relaxed font-medium">
            Aspiring professional dedicated to bridging the gap between technical excellence and strategic leadership. Currently focused on mastering neural architectures and market dynamics to drive innovation in the global landscape.
          </p>
          <div className="pt-6 border-t border-white/5">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-4">Core Values</h4>
            <div className="flex flex-wrap gap-2">
              {['Innovation', 'Integrity', 'Continuous Growth', 'Collaboration'].map(val => (
                <span key={val} className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                  {val}
                </span>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
