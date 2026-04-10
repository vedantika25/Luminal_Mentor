import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bell, Shield, Eye, Globe, Zap, Smartphone } from 'lucide-react';

export function SettingsView() {
  const [settings, setSettings] = useState([
    {
      title: 'Neural Preferences',
      items: [
        { id: 'realtime', icon: Zap, label: 'Real-time Analysis', desc: 'Continuous neural processing of profile updates', active: true },
        { id: 'global', icon: Globe, label: 'Global Market Sync', desc: 'Sync with international job market trends', active: true },
      ]
    },
    {
      title: 'Security & Privacy',
      items: [
        { id: 'encryption', icon: Shield, label: 'Data Encryption', desc: 'End-to-end encryption for all resume data', active: true },
        { id: 'public', icon: Eye, label: 'Public Profile', desc: 'Allow mentors to discover your neural trajectory', active: false },
      ]
    },
    {
      title: 'Notifications',
      items: [
        { id: 'push', icon: Bell, label: 'Push Notifications', desc: 'Alerts for skill lab updates and mentor chats', active: true },
        { id: 'sync', icon: Smartphone, label: 'Mobile Sync', desc: 'Sync progress across all registered devices', active: true },
      ]
    }
  ]);

  const toggleSetting = (groupIdx: number, itemId: string) => {
    setSettings(prev => {
      const newSettings = [...prev];
      const item = newSettings[groupIdx].items.find(i => i.id === itemId);
      if (item) {
        item.active = !item.active;
      }
      return newSettings;
    });
  };

  return (
    <div className="space-y-12">
      <header>
        <h2 className="text-4xl font-headline font-extrabold tracking-tight text-on-surface">Settings</h2>
        <p className="text-slate-400 font-medium mt-2">Configure your neural interface and privacy protocols.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-10">
          {settings.map((group, gIdx) => (
            <motion.section 
              key={group.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: gIdx * 0.1 }}
              className="space-y-6"
            >
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-primary/70 ml-2">{group.title}</h3>
              <div className="space-y-4">
                {group.items.map((item) => (
                  <div key={item.id} className="premium-card rounded-2xl p-6 flex items-center justify-between group hover:border-primary/20 transition-all">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-headline font-bold text-on-surface">{item.label}</h4>
                        <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => toggleSetting(gIdx, item.id)}
                      className={`w-12 h-6 rounded-full relative transition-colors ${item.active ? 'bg-primary' : 'bg-slate-800'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${item.active ? 'left-7' : 'left-1'}`} />
                    </button>
                  </div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="premium-card rounded-[40px] p-12 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 border-white/5 flex flex-col justify-between h-fit lg:sticky lg:top-12"
        >
          <div className="space-y-6">
            <h3 className="text-2xl font-headline font-extrabold text-on-surface">System Status</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 font-medium">Neural Engine</span>
                <span className="text-green-400 font-bold flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  Operational
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 font-medium">Market Sync</span>
                <span className="text-green-400 font-bold">Active</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-slate-500 font-medium">Version</span>
                <span className="text-slate-400 font-bold">4.2.0-Neural</span>
              </div>
            </div>
          </div>

          <div className="mt-12 space-y-4">
            <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
              Export Neural Data
            </button>
            <button className="w-full py-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest hover:bg-red-500/20 transition-all">
              Reset Neural Profile
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
