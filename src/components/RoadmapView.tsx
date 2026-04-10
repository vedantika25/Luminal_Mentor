import React from 'react';
import { motion } from 'motion/react';
import { RoadmapNode } from '../services/geminiService';
import { Zap, Target, Milestone, ChevronRight, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface RoadmapViewProps {
  nodes: RoadmapNode[];
}

export function RoadmapView({ nodes }: RoadmapViewProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Skill': return <Zap className="w-4 h-4" />;
      case 'Project': return <Target className="w-4 h-4" />;
      case 'Milestone': return <Milestone className="w-4 h-4" />;
      default: return <Zap className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Skill': return 'text-primary border-primary/20 bg-primary/5';
      case 'Project': return 'text-secondary border-secondary/20 bg-secondary/5';
      case 'Milestone': return 'text-tertiary border-tertiary/20 bg-tertiary/5';
      default: return 'text-primary border-primary/20 bg-primary/5';
    }
  };

  return (
    <div className="relative py-10">
      {/* Vertical Line */}
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-secondary/50 to-transparent hidden md:block" />

      <div className="space-y-12 relative z-10">
        {nodes.map((node, idx) => (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex flex-col md:flex-row gap-8 items-start relative"
          >
            {/* Step Number / Icon */}
            <div className="flex-shrink-0 relative z-20">
              <div className={cn(
                "w-16 h-16 rounded-2xl border flex flex-col items-center justify-center shadow-xl backdrop-blur-xl",
                getTypeColor(node.type)
              )}>
                <span className="text-[10px] font-bold opacity-50 mb-1">STEP {idx + 1}</span>
                {getTypeIcon(node.type)}
              </div>
              
              {/* Connector for mobile */}
              {idx < nodes.length - 1 && (
                <div className="absolute left-1/2 top-16 w-px h-12 bg-white/10 md:hidden" />
              )}
            </div>

            {/* Content Card */}
            <div className="flex-1 premium-card rounded-3xl p-8 group hover:border-primary/40 transition-all duration-500 relative">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h4 className="text-2xl font-headline font-extrabold text-on-surface group-hover:text-primary transition-colors">
                    {node.title}
                  </h4>
                  <div className="flex items-center gap-3 mt-2">
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider",
                      node.difficulty === 'Low' ? 'bg-green-500/10 text-green-400' :
                      node.difficulty === 'Medium' ? 'bg-yellow-500/10 text-yellow-400' :
                      'bg-red-500/10 text-red-400'
                    )}>
                      {node.difficulty} Difficulty
                    </span>
                    <span className="text-[10px] font-label font-bold uppercase tracking-widest text-slate-500">
                      Impact: <span className="text-primary">+{node.impact}%</span>
                    </span>
                  </div>
                </div>
                
                {idx === 0 && (
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
                    <CheckCircle2 className="w-3 h-3" />
                    Current Focus
                  </div>
                )}
              </div>

              <p className="text-base text-slate-400 leading-relaxed font-medium mb-6">
                {node.description}
              </p>

              {idx < nodes.length - 1 && (
                <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase tracking-widest group-hover:text-primary transition-colors">
                  <span>Next Phase</span>
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-on-surface/60">{nodes[idx + 1].title}</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trajectory Summary */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-16 p-8 rounded-3xl bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 border border-white/5 text-center"
      >
        <h3 className="text-2xl font-headline font-extrabold text-on-surface mb-4">Sequential Growth Path</h3>
        <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
          This roadmap is designed as a <span className="text-primary font-bold">Linear Progression</span>. Complete each phase to unlock the next level of your professional evolution. Each step is a prerequisite for the high-impact milestones that follow.
        </p>
      </motion.div>
    </div>
  );
}
