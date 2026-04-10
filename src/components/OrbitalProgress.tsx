import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface OrbitalProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function OrbitalProgress({
  value,
  max = 100,
  size = 224,
  strokeWidth = 12,
  className
}: OrbitalProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / max) * circumference;

  return (
    <div className={cn("relative flex items-center justify-center", className)} style={{ width: size, height: size }}>
      <svg className="w-full h-full transform -rotate-90">
        <circle
          className="text-white/5"
          cx={size / 2}
          cy={size / 2}
          fill="transparent"
          r={radius}
          stroke="currentColor"
          strokeWidth={2}
        />
        <motion.circle
          className="text-primary orbital-glow"
          cx={size / 2}
          cy={size / 2}
          fill="transparent"
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-6xl font-black font-headline text-on-surface text-glow leading-none">
          {value}
        </span>
        <span className="text-slate-500 font-label text-sm font-bold mt-1">
          /{max}
        </span>
      </div>
    </div>
  );
}
