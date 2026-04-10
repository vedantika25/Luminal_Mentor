import React from 'react';
import { cn } from '@/src/lib/utils';

interface SkillBadgeProps {
  name: string;
  type?: 'primary' | 'secondary';
  className?: string;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({ name, type = 'primary', className }) => {
  const isPrimary = type === 'primary';
  
  return (
    <div className={cn(
      "px-6 py-3 rounded-2xl font-headline font-bold text-xs flex items-center gap-3 transition-all cursor-default",
      isPrimary 
        ? "bg-primary/5 border border-primary/10 text-primary hover:bg-primary/10" 
        : "bg-secondary/5 border border-secondary/10 text-secondary hover:bg-secondary/10",
      className
    )}>
      <span className={cn(
        "w-1.5 h-1.5 rounded-full",
        isPrimary ? "bg-primary orbital-glow" : "bg-secondary orbital-glow"
      )} />
      {name}
    </div>
  );
};
