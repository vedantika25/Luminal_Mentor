import { 
  LayoutDashboard, 
  Map, 
  BrainCircuit, 
  Users,
  User,
  Settings
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'career', label: 'Path', icon: Map },
    { id: 'skills', label: 'Skills', icon: BrainCircuit },
    { id: 'mentorship', label: 'Mentor', icon: Users },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-slate-950/80 backdrop-blur-2xl flex justify-around items-center py-5 z-50 border-t border-white/5">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onTabChange(item.id)}
          className={cn(
            "flex flex-col items-center gap-1.5 transition-colors",
            activeTab === item.id ? "text-primary" : "text-slate-500"
          )}
        >
          <item.icon className="w-6 h-6" />
          <span className="text-[9px] font-headline font-extrabold uppercase tracking-widest">
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
