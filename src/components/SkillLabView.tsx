import React from 'react';
import { motion } from 'motion/react';
import { BrainCircuit, BookOpen, Trophy, Star } from 'lucide-react';

export function SkillLabView() {
  const learningPaths = [
    { title: 'Strategic Leadership', progress: 45, icon: Star, color: 'text-primary' },
    { title: 'Advanced Analytics', progress: 72, icon: BrainCircuit, color: 'text-secondary' },
    { title: 'Market Dynamics', progress: 20, icon: BookOpen, color: 'text-tertiary' },
  ];

  return (
    <div className="space-y-12">
      <header>
        <h2 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface">Skill Lab</h2>
        <p className="text-slate-400 font-medium mt-2">Interactive neural training modules to accelerate your evolution.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {learningPaths.map((path, idx) => (
          <motion.div
            key={path.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="premium-card rounded-3xl p-8 group hover:border-primary/40 transition-all"
          >
            <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${path.color}`}>
              <path.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-headline font-extrabold text-on-surface mb-4">{path.title}</h3>
            
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                <span>Progress</span>
                <span>{path.progress}%</span>
              </div>
              <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${path.color.replace('text', 'bg')}`}
                  style={{ width: `${path.progress}%` }}
                />
              </div>
            </div>

            <button className="w-full mt-8 py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all">
              Resume Module
            </button>
          </motion.div>
        ))}
      </div>

      <section className="premium-card rounded-3xl p-10 border-dashed border-white/10 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
          <Trophy className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl font-headline font-extrabold text-on-surface mb-2">Skill Challenges</h3>
        <p className="text-slate-400 max-w-md mb-8">Validate your expertise through real-world simulation challenges and earn neural badges.</p>
        <button className="px-8 py-4 rounded-2xl bg-primary text-on-primary font-bold font-headline shadow-lg shadow-primary/20">
          Browse Challenges
        </button>
      </section>
    </div>
  );
}
