import { Settings, UserCircle } from 'lucide-react';

export function TopNav() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl shadow-[0_0_40px_-15px_rgba(47,217,244,0.1)] flex justify-between items-center px-6 py-4">
      <div className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent font-headline">
        Luminal Mentor
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        <a href="#" className="text-primary font-bold border-b-2 border-primary px-2 py-1">Dashboard</a>
        <a href="#" className="text-slate-400 hover:text-slate-200 transition-all px-2 py-1">Career Path</a>
        <a href="#" className="text-slate-400 hover:text-slate-200 transition-all px-2 py-1">Skill Lab</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-slate-400 hover:bg-white/5 p-2 rounded-full transition-all">
          <Settings className="w-5 h-5" />
        </button>
        <button className="text-teal-400 hover:bg-white/5 p-2 rounded-full transition-all">
          <UserCircle className="w-6 h-6" />
        </button>
      </div>
    </nav>
  );
}
