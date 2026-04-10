import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LandingView } from './components/LandingView';
import { DashboardView } from './components/DashboardView';
import { SkillLabView } from './components/SkillLabView';
import { MentorshipView } from './components/MentorshipView';
import { CareerPathView } from './components/CareerPathView';
import { ProfileView } from './components/ProfileView';
import { SettingsView } from './components/SettingsView';
import { LoginView } from './components/LoginView';
import { Sidebar } from './components/Sidebar';
import { BottomNav } from './components/BottomNav';
import { TopNav } from './components/TopNav';
import { analyzeCareer, CareerAnalysis } from './services/geminiService';

export default function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisData, setAnalysisData] = useState<CareerAnalysis | null>(null);
  const [lastInput, setLastInput] = useState<{ name: string; quizAnswers: Record<number, string>; skillsInput: string } | null>(null);
  const [user, setUser] = useState<{ username: string; avatar: string } | null>(null);

  const handleAnalyze = async (data: { name: string; quizAnswers: Record<number, string>; skillsInput: string }) => {
    setIsAnalyzing(true);
    setLastInput(data);
    try {
      const result = await analyzeCareer(data);
      setAnalysisData(result);
      setView('dashboard');
      setActiveTab('dashboard');
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRefresh = async () => {
    if (lastInput) {
      setIsAnalyzing(true);
      try {
        const result = await analyzeCareer(lastInput);
        setAnalysisData(result);
      } catch (error) {
        console.error("Refresh failed:", error);
      } finally {
        setIsAnalyzing(false);
      }
    }
  };

  const handleLogin = (username: string, avatar: string) => {
    setUser({ username, avatar });
  };

  const handleLogout = () => {
    setUser(null);
  };

  const renderActiveView = () => {
    if (!analysisData) return null;

    switch (activeTab) {
      case 'dashboard':
        return <DashboardView data={analysisData} onRefresh={handleRefresh} />;
      case 'career':
        return <CareerPathView data={analysisData} />;
      case 'skills':
        return <SkillLabView />;
      case 'mentorship':
        return <MentorshipView />;
      case 'profile':
        return user ? <ProfileView user={user} onLogout={handleLogout} /> : <LoginView onLogin={handleLogin} />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView data={analysisData} onRefresh={handleRefresh} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body selection:bg-primary/30">
      <AnimatePresence mode="wait">
        {view === 'landing' ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <TopNav />
            <LandingView onAnalyze={handleAnalyze} />
            
            {/* Analysis Overlay */}
            {isAnalyzing && (
              <div className="fixed inset-0 z-[100] bg-surface/80 backdrop-blur-xl flex flex-col items-center justify-center">
                <motion.div 
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 180, 360]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="w-24 h-24 rounded-full border-4 border-primary border-t-transparent orbital-glow mb-8"
                />
                <h2 className="text-2xl font-headline font-bold text-glow animate-pulse">
                  Neural Processing Active...
                </h2>
                <p className="text-slate-400 mt-2">Synthesizing personalized career trajectories</p>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex"
          >
            <Sidebar 
              activeTab={activeTab} 
              onTabChange={setActiveTab} 
              onAnalyze={() => setView('landing')}
              user={user}
            />
            
            <main className="flex-1 lg:ml-72 p-6 md:p-12 lg:p-16 min-h-screen">
              {/* Mobile Header */}
              <header className="flex justify-between items-center w-full lg:hidden mb-12">
                <h1 className="text-2xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-headline">
                  Luminal
                </h1>
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  {user ? (
                    <img src={user.avatar} className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <span className="text-slate-400 text-[10px] font-bold">Guest</span>
                  )}
                </div>
              </header>

              {renderActiveView()}
              
              <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
            </main>
            
            {/* Refresh Loading Overlay */}
            {isAnalyzing && (
              <div className="fixed inset-0 z-[100] bg-surface/20 backdrop-blur-sm flex items-center justify-center">
                <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
