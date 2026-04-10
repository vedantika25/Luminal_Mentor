import { cn } from '@/src/lib/utils';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  impact?: string;
  className?: string;
}

export function ProjectCard({
  title,
  description,
  image,
  tags,
  impact,
  className
}: ProjectCardProps) {
  return (
    <div className={cn("premium-card rounded-3xl overflow-hidden group flex flex-col", className)}>
      <div className="h-52 overflow-hidden relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-transparent to-transparent" />
        {impact && (
          <div className="absolute bottom-4 left-4">
            <span className="px-3 py-1 bg-primary/20 backdrop-blur-md border border-primary/30 text-[9px] font-black uppercase tracking-widest text-primary rounded-lg">
              {impact}
            </span>
          </div>
        )}
      </div>
      
      <div className="p-8 space-y-4 flex-1 flex flex-col">
        <h4 className="text-xl font-headline font-extrabold text-on-surface">{title}</h4>
        <p className="text-slate-400 text-xs leading-relaxed font-medium flex-1">
          {description}
        </p>
        <div className="pt-6 flex flex-wrap gap-2">
          {tags.map(tag => (
            <span 
              key={tag}
              className="px-3 py-1.5 bg-white/5 rounded-xl text-[10px] font-bold text-slate-300 border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
