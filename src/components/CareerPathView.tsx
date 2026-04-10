import React from 'react';
import { motion } from 'motion/react';
import { RoadmapView } from './RoadmapView';
import { CareerAnalysis } from '../services/geminiService';
import { Map, Compass, Target } from 'lucide-react';

interface CareerPathViewProps {
  data: CareerAnalysis;
}

export function CareerPathView({ data }: CareerPathViewProps) {
  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-primary mb-2">
            <Map className="w-6 h-6" />
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em]">Neural Trajectory</span>
          </div>
          <h2 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface">Career Path</h2>
          <p className="text-slate-400 font-medium">Your sequential evolution towards industry mastery.</p>
        </div>
        
        <div className="flex gap-4">
          <div className="premium-card rounded-2xl px-6 py-4 flex items-center gap-4">
            <Compass className="w-5 h-5 text-secondary" />
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Target Role</p>
              <p className="text-sm font-headline font-bold text-on-surface">{data.careerMatches[0]?.title || 'Analyzing...'}</p>
            </div>
          </div>
          <div className="premium-card rounded-2xl px-6 py-4 flex items-center gap-4">
            <Target className="w-5 h-5 text-tertiary" />
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Match Strength</p>
              <p className="text-sm font-headline font-bold text-on-surface">{data.careerMatches[0]?.matchScore || 0}%</p>
            </div>
          </div>
        </div>
      </header>

      <div className="premium-card rounded-[40px] p-8 md:p-12 lg:p-16">
        <RoadmapView nodes={data.roadmap} />
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="premium-card rounded-3xl p-10 space-y-6">
          <h3 className="text-2xl font-headline font-extrabold text-on-surface">Path Insights</h3>
          <div className="space-y-4">
            {data.careerMatches.slice(0, 3).map((match, idx) => (
              <div key={match.title} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <h4 className="font-headline font-bold text-sm text-on-surface">{match.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-1">{match.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-primary">{match.matchScore}%</p>
                  <p className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">Alignment</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="premium-card rounded-3xl p-10 bg-primary/5 border-primary/20 relative overflow-hidden">
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <h3 className="text-2xl font-headline font-extrabold text-on-surface mb-6">Strategic Advice</h3>
          <p className="text-slate-300 leading-relaxed font-medium mb-8">
            Based on your neural profile, you are currently in a <span className="text-primary font-bold">Transition Phase</span>. Focus on the first two steps of your roadmap to solidify your foundation before attempting the high-impact projects.
          </p>
          <button className="w-full py-4 rounded-2xl bg-primary text-on-primary font-bold font-headline shadow-lg shadow-primary/20 hover:opacity-90 transition-all">
            Download Full Roadmap (PDF)
          </button>
        </div>
      </section>
    </div>
  );
}
