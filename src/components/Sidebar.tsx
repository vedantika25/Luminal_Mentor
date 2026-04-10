import { 
  LayoutDashboard, 
  Map, 
  BrainCircuit, 
  Users, 
  HelpCircle, 
  LogOut,
  Sparkles,
  User,
  Settings
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onAnalyze: () => void;
  user: { username: string; avatar: string } | null;
}

export function Sidebar({ activeTab, onTabChange, onAnalyze, user }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'career', label: 'Career Path', icon: Map },
    { id: 'skills', label: 'Skill Lab', icon: BrainCircuit },
    { id: 'mentorship', label: 'Mentorship', icon: Users },
  ];

  return (
    <aside className="hidden lg:flex flex-col h-screen w-72 border-r border-white/5 bg-slate-950/40 backdrop-blur-3xl fixed left-0 top-0 z-50 py-10 shadow-2xl">
      <div className="px-8 mb-12">
        <h1 className="text-primary font-extrabold font-headline text-2xl tracking-tight mb-8">
          Luminal Mentor
        </h1>
        
        <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
          <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary/20 ring-offset-2 ring-offset-background bg-slate-800">
            {user ? (
              <img 
                src={user.avatar} 
                alt="User Profile" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <User className="w-6 h-6 text-slate-600" />
              </div>
            )}
          </div>
          <div>
            <p className="font-headline font-bold text-sm text-on-surface truncate max-w-[120px]">
              {user ? user.username : 'Guest User'}
            </p>
            <p className="font-label text-[10px] text-primary uppercase tracking-[0.15em] font-bold">
              {user ? 'Neural Profile' : 'Lvl 0 Insight'}
            </p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-6 space-y-3">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={cn(
              "w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl transition-all duration-300",
              activeTab === item.id 
                ? "bg-primary/10 text-primary border border-primary/20 shadow-lg shadow-primary/5" 
                : "text-slate-400 hover:text-on-surface hover:bg-white/5"
            )}
          >
            <item.icon className={cn("w-[22px]", activeTab === item.id && "font-bold")} />
            <span className="font-headline font-semibold tracking-wide text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="px-6 mt-auto space-y-6">
        <button 
          onClick={onAnalyze}
          className="w-full py-4 px-4 bg-gradient-to-br from-primary via-primary to-secondary rounded-2xl text-on-primary font-bold font-headline text-sm active:scale-[0.98] transition-all duration-300 shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          Analyze Resume
        </button>
        
        <div className="pt-6 border-t border-white/5 flex justify-around items-center px-4">
          <button 
            onClick={() => onTabChange('settings')}
            className={cn(
              "p-2 rounded-xl transition-all duration-300",
              activeTab === 'settings' ? "text-primary bg-primary/10 shadow-lg shadow-primary/5" : "text-slate-500 hover:text-primary hover:bg-white/5"
            )}
          >
            <Settings className="w-6 h-6" />
          </button>
          <button 
            onClick={() => onTabChange('profile')}
            className={cn(
              "p-2 rounded-xl transition-all duration-300",
              activeTab === 'profile' ? "text-primary bg-primary/10 shadow-lg shadow-primary/5" : "text-slate-500 hover:text-primary hover:bg-white/5"
            )}
          >
            <User className="w-6 h-6" />
          </button>
        </div>
      </div>
    </aside>
  );
}
