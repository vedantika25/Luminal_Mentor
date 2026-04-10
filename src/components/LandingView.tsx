import { Upload, Sparkles, BrainCircuit, Route, BarChart3, Lightbulb, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface LandingViewProps {
  onAnalyze: (data: { name: string; quizAnswers: Record<number, string>; skillsInput: string }) => void;
}

export function LandingView({ onAnalyze }: LandingViewProps) {
  const [name, setName] = useState('');
  const [skillsInput, setSkillsInput] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<Record<number, string>>({});
  const [isQuizAnalyzed, setIsQuizAnalyzed] = useState(false);

  const quizQuestions = [
    {
      id: 1,
      question: "Which domain best describes your current expertise or interest?",
      type: 'choice',
      options: ['Engineering/Tech', 'Business/MBA', 'Arts/Design', 'Healthcare/Science', 'Social Sciences']
    },
    {
      id: 2,
      question: "Which work environment fuels your productivity?",
      type: 'choice',
      options: ['Deep Focus', 'Dynamic Team', 'Strategic Lead', 'Creative Studio']
    },
    {
      id: 3,
      question: "What is your primary growth objective for the next 12 months?",
      type: 'text',
      placeholder: "e.g., Mastering cloud architecture, leading a marketing campaign, starting a research project..."
    },
    {
      id: 4,
      question: "What's your preferred problem-solving approach?",
      type: 'choice',
      options: ['Analytical/Data-Driven', 'Creative/Intuitive', 'Collaborative/Consensus', 'Hands-on/Practical']
    },
    {
      id: 5,
      question: "Describe a recent challenge you solved and how you approached it.",
      type: 'text',
      placeholder: "Share a brief summary of your process (technical or non-technical)..."
    },
    {
      id: 6,
      question: "What's your ideal project duration?",
      type: 'choice',
      options: ['Short Sprints', 'Long-term Vision', 'Continuous Evolution', 'One-off Tasks']
    },
    {
      id: 7,
      question: "What motivates you most in a professional setting?",
      type: 'choice',
      options: ['Innovation', 'Stability', 'Social Impact', 'Financial Growth', 'Leadership']
    },
    {
      id: 8,
      question: "How do you prefer to learn new skills?",
      type: 'choice',
      options: ['Self-paced Online', 'Mentorship', 'Academic/Formal', 'Learning by Doing']
    }
  ];

  const handleTextChange = (qId: number, value: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      [qId]: value
    }));
  };

  const toggleOption = (qId: number, option: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      [qId]: prev[qId] === option ? '' : option
    }));
  };

  const handleQuizAnalyze = () => {
    const allAnswered = quizQuestions.every(q => selectedOptions[q.id] && selectedOptions[q.id].trim() !== '');
    if (allAnswered) {
      setIsQuizAnalyzed(true);
    }
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    onAnalyze({
      name,
      quizAnswers: selectedOptions,
      skillsInput
    });
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute top-[40%] -right-[5%] w-[40%] h-[40%] rounded-full bg-secondary/5 blur-[100px]" />
      </div>

      <main className="flex-1 z-10 pt-32 pb-20 px-6 container mx-auto max-w-5xl flex flex-col items-center">
        {/* Hero Section */}
        <header className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-label text-xs uppercase tracking-[0.2em] text-secondary mb-4 block"
          >
            Future Architect • Level 4 Insight
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent px-4"
          >
            AI Career & Skill Analyzer
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-on-surface-variant text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            Discover your ideal career path with AI-driven insights. Our neural engine maps your skills against global industry demand.
          </motion.p>
        </header>

        {/* Input Area */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full max-w-3xl"
        >
          <div className="bg-primary/5 backdrop-blur-2xl rounded-3xl p-8 md:p-12 border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
            
            <form className="space-y-8 relative z-10" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-label text-xs text-primary-fixed-dim ml-1 uppercase tracking-widest">Identify Yourself</label>
                  <input 
                    type="text" 
                    placeholder="Full Name (Optional)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-surface-container-lowest text-on-surface rounded-xl px-4 py-4 border-none focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-on-surface-variant/40"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="font-label text-xs text-primary-fixed-dim ml-1 uppercase tracking-widest">Document Analysis</label>
                  <div className="relative group">
                    <input type="file" id="resume-upload" className="hidden" />
                    <label 
                      htmlFor="resume-upload"
                      className="flex items-center justify-center gap-3 w-full bg-surface-container-highest/50 hover:bg-surface-container-highest transition-colors cursor-pointer rounded-xl px-4 py-4 border border-white/5 group-hover:border-primary/20"
                    >
                      <Upload className="w-5 h-5 text-secondary" />
                      <span className="text-on-surface font-medium">Upload Resume</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Quiz Section */}
              <div className="space-y-6 p-6 md:p-8 rounded-2xl bg-white/5 border border-white/5">
                <div className="flex items-center justify-between mb-2">
                  <label className="font-label text-xs text-primary-fixed-dim ml-1 uppercase tracking-widest">Career Alignment Quiz</label>
                  <div className="px-2 py-1 rounded-md bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-wider">
                    AI Analysis Ready
                  </div>
                </div>
                
                <div className="grid grid-cols-1 gap-8">
                  {quizQuestions.map((q) => (
                    <div key={q.id} className="space-y-3">
                      <p className="text-sm text-on-surface-variant font-medium">{q.id}. {q.question}</p>
                      
                      {q.type === 'choice' ? (
                        <div className="flex flex-wrap gap-2">
                          {q.options?.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => toggleOption(q.id, opt)}
                              className={`px-4 py-2 rounded-lg border text-xs transition-all ${
                                selectedOptions[q.id] === opt 
                                  ? 'bg-primary/20 border-primary text-primary' 
                                  : 'bg-surface-container-lowest border-white/5 text-on-surface/60 hover:border-primary/50'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <input 
                          type="text"
                          placeholder={q.placeholder}
                          value={selectedOptions[q.id] || ''}
                          onChange={(e) => handleTextChange(q.id, e.target.value)}
                          className="w-full bg-surface-container-lowest text-on-surface rounded-xl px-4 py-3 text-xs border border-white/5 focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-on-surface-variant/30"
                        />
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center gap-4 border-t border-white/5 mt-4">
                  <button 
                    type="button"
                    onClick={handleQuizAnalyze}
                    className="flex items-center gap-2 text-xs font-bold text-secondary hover:text-primary transition-colors group disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={Object.keys(selectedOptions).length < quizQuestions.length}
                  >
                    <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                    {isQuizAnalyzed ? 'Re-Analyze Quiz' : 'Analyze Quiz Data'}
                  </button>

                  <AnimatePresence>
                    {isQuizAnalyzed && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-[10px] text-primary font-bold uppercase tracking-widest"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        Neural Profile Synced
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-label text-xs text-primary-fixed-dim ml-1 uppercase tracking-widest">Cognitive Skill Input</label>
                <div className="relative">
                  <textarea 
                    rows={4}
                    placeholder="List your key skills, experiences, or aspirations..."
                    value={skillsInput}
                    onChange={(e) => setSkillsInput(e.target.value)}
                    className="w-full bg-surface-container-lowest text-on-surface rounded-xl px-4 py-4 border-none focus:ring-1 focus:ring-primary/40 transition-all placeholder:text-on-surface-variant/40 resize-none"
                  />
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 text-[10px] font-label text-on-surface-variant/40">
                    <Sparkles className="w-3 h-3" />
                    Neural processing active
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full py-5 rounded-2xl bg-gradient-to-r from-primary to-secondary text-on-primary font-headline font-extrabold text-xl tracking-tight shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <BarChart3 className="w-6 h-6" />
                  Analyze Career Path
                </button>
              </div>
            </form>
          </div>

          {/* Features Bento */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-surface-container-low border border-white/5 flex flex-col gap-3">
              <BrainCircuit className="text-primary w-8 h-8" />
              <h3 className="font-headline font-bold text-on-surface">Skill Mapping</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Cross-reference your unique skills with 10k+ global job roles.</p>
            </div>
            <div className="p-6 rounded-2xl bg-surface-container-low border border-white/5 flex flex-col gap-3">
              <Route className="text-secondary w-8 h-8" />
              <h3 className="font-headline font-bold text-on-surface">Growth Paths</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Visualized multi-year career trajectory planning with AI milestones.</p>
            </div>
            <div className="p-6 rounded-2xl bg-surface-container-low border border-white/5 flex flex-col gap-3">
              <BarChart3 className="text-tertiary w-8 h-8" />
              <h3 className="font-headline font-bold text-on-surface">Market Pulse</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Real-time demand analytics for your specific skill combination.</p>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="mt-auto py-10 px-6 border-t border-white/5 bg-surface-container-lowest">
        <div className="container mx-auto max-w-5xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Lightbulb className="w-4 h-4 text-on-primary" />
            </div>
            <span className="font-headline font-bold text-slate-200">Luminal Mentor</span>
          </div>
          <div className="flex gap-8 text-xs font-label text-on-surface-variant tracking-widest uppercase">
            <a href="#" className="hover:text-primary transition-colors">Privacy Neural Protocol</a>
            <a href="#" className="hover:text-primary transition-colors">API Insight</a>
            <a href="#" className="hover:text-primary transition-colors">Terminal Support</a>
          </div>
          <div className="text-on-surface-variant/40 text-[10px] font-label uppercase tracking-widest">
            © 2024 NEURAL CORE SYSTEMS. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}
