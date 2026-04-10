import { cn } from '@/src/lib/utils';
import { LucideIcon } from 'lucide-react';

interface CareerCardProps {
  title: string;
  description: string;
  matchScore: number;
  icon: LucideIcon;
  isTopFit?: boolean;
  className?: string;
}

export function CareerCard({
  title,
  description,
  matchScore,
  icon: Icon,
  isTopFit,
  className
}: CareerCardProps) {
  return (
    <div className={cn(
      "premium-card p-8 rounded-3xl relative overflow-hidden group",
      isTopFit && "border-primary/40",
      className
    )}>
      {isTopFit && (
        <div className="absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      )}
      <div className="flex flex-col lg:flex-row lg:items-center gap-10">
        <div className={cn(
          "w-20 h-20 rounded-2xl border flex items-center justify-center shrink-0",
          isTopFit 
            ? "bg-primary/10 border-primary/20 text-primary" 
            : "bg-white/5 border-white/5 text-slate-400"
        )}>
          <Icon className="w-10 h-10" />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-2xl font-headline font-extrabold text-on-surface">{title}</h3>
            {isTopFit && (
              <span className="px-3 py-1 bg-primary/10 border border-primary/30 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">
                Top Fit
              </span>
            )}
          </div>
          <p className="text-slate-400 text-sm max-w-2xl leading-relaxed font-medium">
            {description}
          </p>
        </div>

        <div className="flex flex-col items-end gap-3 min-w-[200px]">
          <div className="flex items-baseline gap-2">
            <span className={cn(
              "text-4xl font-black font-headline text-glow",
              isTopFit ? "text-primary" : "text-slate-200"
            )}>
              {matchScore}%
            </span>
            <span className="text-[10px] font-headline font-bold text-slate-500 uppercase tracking-widest">
              Match Score
            </span>
          </div>
          <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
            <div 
              className={cn(
                "h-full rounded-full transition-all duration-1000",
                isTopFit ? "bg-primary shadow-[0_0_10px_rgba(47,217,244,0.5)]" : "bg-slate-500"
              )}
              style={{ width: `${matchScore}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
