import React from 'react';
import { motion } from 'motion/react';
import { Users, MessageSquare, Calendar, Star } from 'lucide-react';

export function MentorshipView() {
  const mentors = [
    { name: 'Dr. Sarah Chen', role: 'Strategic Director', expertise: 'Market Strategy', rating: 4.9, image: 'https://picsum.photos/seed/sarah/100/100' },
    { name: 'Marcus Thorne', role: 'Operations Lead', expertise: 'Process Optimization', rating: 4.8, image: 'https://picsum.photos/seed/marcus/100/100' },
    { name: 'Elena Rodriguez', role: 'Innovation Head', expertise: 'Product Design', rating: 5.0, image: 'https://picsum.photos/seed/elena/100/100' },
  ];

  return (
    <div className="space-y-12">
      <header>
        <h2 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface">Mentorship</h2>
        <p className="text-slate-400 font-medium mt-2">Connect with industry titans and accelerate your neural growth.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mentors.map((mentor, idx) => (
          <motion.div
            key={mentor.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="premium-card rounded-3xl p-8 group hover:border-primary/40 transition-all"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-primary/20">
                <img src={mentor.image} alt={mentor.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h3 className="font-headline font-extrabold text-on-surface">{mentor.name}</h3>
                <p className="text-xs text-slate-400 font-medium">{mentor.role}</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-bold uppercase tracking-widest">Expertise</span>
                <span className="text-primary font-bold">{mentor.expertise}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-bold uppercase tracking-widest">Rating</span>
                <div className="flex items-center gap-1 text-secondary">
                  <Star className="w-3 h-3 fill-current" />
                  <span className="font-bold">{mentor.rating}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
                <MessageSquare className="w-3 h-3" />
                Chat
              </button>
              <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest hover:opacity-90 transition-all">
                <Calendar className="w-3 h-3" />
                Book
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <section className="premium-card rounded-3xl p-10 bg-gradient-to-br from-secondary/10 to-transparent border-secondary/20 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-2xl font-headline font-extrabold text-on-surface">Neural Matching</h3>
          <p className="text-slate-400 max-w-md">Let our AI find the perfect mentor based on your current trajectory and growth vector.</p>
        </div>
        <button className="px-8 py-4 rounded-2xl bg-secondary text-on-secondary font-bold font-headline shadow-lg shadow-secondary/20 whitespace-nowrap">
          Find My Match
        </button>
      </section>
    </div>
  );
}
