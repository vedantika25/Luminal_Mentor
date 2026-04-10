import { RefreshCw, Sparkles, LayoutGrid, PencilRuler, Database, Package, ArrowRight, Code, Cpu, Globe, LucideIcon, Network, Briefcase, TrendingUp, Users, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { OrbitalProgress } from './OrbitalProgress';
import { SkillBadge } from './SkillBadge';
import { CareerCard } from './CareerCard';
import { ProjectCard } from './ProjectCard';
import { RoadmapView } from './RoadmapView';
import { CareerAnalysis } from '../services/geminiService';

const iconMap: Record<string, LucideIcon> = {
  PencilRuler,
  Database,
  Package,
  Code,
  Cpu,
  Globe,
  Briefcase,
  TrendingUp,
  Users,
  Shield
};

interface DashboardViewProps {
  data: CareerAnalysis;
  onRefresh?: () => void;
}

export function DashboardView({ data, onRefresh }: DashboardViewProps) {
  const {
    overallScore,
    technicalProwess,
    toolMastery,
    marketAlignment,
    leadershipPotential,
    skills,
    careerMatches,
    growthVector,
    projects,
    roadmap
  } = data;

  return (
    <div className="space-y-12 pb-20 lg:pb-10">
      {/* Header / Stats Row */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
        {/* Resume Score */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="xl:col-span-5 premium-card rounded-3xl p-10 flex flex-col justify-between relative overflow-hidden"
        >
          <div className="absolute -top-32 -left-32 w-80 h-80 bg-primary/5 blur-[120px] rounded-full" />
          <div>
            <h3 className="font-headline text-xs font-extrabold uppercase tracking-[0.3em] text-primary/70 mb-10">System Diagnostic</h3>
            <div className="flex flex-col items-center justify-center">
              <OrbitalProgress value={overallScore} />
            </div>
          </div>
          
          <div className="mt-12 space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between font-headline text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                <span>Domain Expertise</span>
                <span className="text-primary">{technicalProwess}%</span>
              </div>
              <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${technicalProwess}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-primary rounded-full" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between font-headline text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                <span>Tool Proficiency</span>
                <span className="text-primary">{toolMastery}%</span>
              </div>
              <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${toolMastery}%` }}
                  transition={{ duration: 1, delay: 0.7 }}
                  className="h-full bg-primary/60 rounded-full" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between font-headline text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                <span>Market Alignment</span>
                <span className="text-secondary">{marketAlignment}%</span>
              </div>
              <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${marketAlignment}%` }}
                  transition={{ duration: 1, delay: 0.9 }}
                  className="h-full bg-secondary rounded-full" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between font-headline text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                <span>Leadership Potential</span>
                <span className="text-tertiary">{leadershipPotential}%</span>
              </div>
              <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${leadershipPotential}%` }}
                  transition={{ duration: 1, delay: 1.1 }}
                  className="h-full bg-tertiary rounded-full" 
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Detected Skills */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="xl:col-span-7 premium-card rounded-3xl p-10 flex flex-col"
        >
          <div className="flex items-start justify-between mb-10">
            <div>
              <h2 className="text-3xl font-headline font-extrabold text-on-surface tracking-tight">Detected Skills</h2>
              <p className="text-slate-400 text-sm mt-2 font-medium">Neural mapping of your core professional competencies.</p>
            </div>
            <button 
              onClick={onRefresh}
              className="bg-white/5 hover:bg-white/10 p-3 rounded-2xl transition-all border border-white/5"
            >
              <RefreshCw className="w-5 h-5 text-primary" />
            </button>
          </div>

          <div className="flex flex-wrap gap-4 mb-auto">
            {skills.map(skill => (
              <div key={skill.name} className="relative group">
                <SkillBadge name={skill.name} type={skill.type} />
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-surface-container-highest px-3 py-1.5 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Proficiency: {skill.proficiency}%</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-secondary">Demand: {skill.demand}</p>
                </div>
              </div>
            ))}
            <button className="px-6 py-3 rounded-2xl border border-dashed border-white/20 text-slate-500 font-headline font-bold text-xs flex items-center gap-3 hover:border-primary/50 hover:text-primary transition-all">
              <span className="text-lg">+</span>
              Append Skill
            </button>
          </div>

          {/* Luminal Suggestion */}
          <div className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 relative group">
            <div className="flex gap-5">
              <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h4 className="font-headline font-extrabold text-sm text-secondary uppercase tracking-widest">Growth Vector</h4>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed font-medium">
                  {growthVector.context} Adding <span className="text-secondary font-bold underline decoration-secondary/30">{growthVector.skill}</span> would optimize your match by <span className="text-secondary font-bold">{growthVector.impact}%</span>.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Neural Trajectory (Roadmap) */}
      <section className="space-y-8">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <h2 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface">Neural Trajectory</h2>
            <p className="text-slate-400 font-medium">Sequential growth mapping through high-impact synapses.</p>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/5 border border-white/10">
            <Network className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-label font-bold uppercase tracking-widest text-slate-400">Sequential Path Active</span>
          </div>
        </div>

        <RoadmapView nodes={roadmap} />
      </section>

      {/* Career Matches */}
      <section className="space-y-8">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <h2 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface">Career Matches</h2>
            <p className="text-slate-400 font-medium">Predictive trajectory alignment based on neural skill parsing.</p>
          </div>
          <a href="#" className="font-headline font-bold text-sm text-primary hover:text-secondary transition-all flex items-center gap-2 group">
            Explore Neural Paths
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {careerMatches.map((match, idx) => (
            <motion.div
              key={match.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <CareerCard 
                {...match} 
                icon={iconMap[match.iconName] || Briefcase} 
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Growth Projects */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface">Growth Projects</h2>
          <button className="text-slate-500 hover:text-white transition-colors">
            <LayoutGrid className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <ProjectCard 
                {...project} 
                image={`https://picsum.photos/seed/${project.imageSeed}/800/600`}
              />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
