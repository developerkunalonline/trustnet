import React, { useState } from 'react';
import { ModuleType } from './types';
import { Dashboard } from './components/Dashboard';
import { FakeNewsDetector, PhishingDetector, CodeSecurity, ConfigAnalyzer, FraudAnalyzer } from './components/Modules';
import { Shield, Eye, Activity, FileCode, Lock, Settings, LayoutDashboard, Terminal, Menu, Zap, LogOut, User } from 'lucide-react';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>(ModuleType.DASHBOARD);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const toggleDemo = () => setIsDemoMode(!isDemoMode);

  const renderModule = () => {
    switch (activeModule) {
      case ModuleType.DASHBOARD: return <Dashboard />;
      case ModuleType.FAKE_NEWS: return <FakeNewsDetector isDemo={isDemoMode} />;
      case ModuleType.PHISHING: return <PhishingDetector isDemo={isDemoMode} />;
      case ModuleType.FRAUD: return <FraudAnalyzer />;
      case ModuleType.CODE_CORRECTOR: return <CodeSecurity type="CORRECTOR" isDemo={isDemoMode} />;
      case ModuleType.CODE_SANITIZER: return <CodeSecurity type="SANITIZER" isDemo={isDemoMode} />;
      case ModuleType.CONFIG_ANALYZER: return <ConfigAnalyzer />;
      default: return <Dashboard />;
    }
  };

  const navItems = [
    { id: ModuleType.DASHBOARD, label: 'Overview', sub: 'System Health', icon: LayoutDashboard },
    { id: ModuleType.FAKE_NEWS, label: 'News Scanner', sub: 'Detect Misinformation', icon: Eye },
    { id: ModuleType.PHISHING, label: 'Phishing Guard', sub: 'Email Safety', icon: Shield },
    { id: ModuleType.FRAUD, label: 'Fraud Monitor', sub: 'Transaction Patterns', icon: Activity },
    { id: ModuleType.CODE_CORRECTOR, label: 'Code Repair', sub: 'Auto-Fix Bugs', icon: FileCode },
    { id: ModuleType.CODE_SANITIZER, label: 'Sanitizer', sub: 'Remove Vulnerabilities', icon: Lock },
    { id: ModuleType.CONFIG_ANALYZER, label: 'Config Check', sub: 'Server Security', icon: Terminal },
  ];

  return (
    <div className="flex h-screen w-full relative overflow-hidden text-slate-200 selection:bg-cyan-500/30">
      {/* Background Effects */}
      <div className="bg-mesh"></div>
      <div className="cyber-grid"></div>

      {/* Sidebar */}
      <aside className={`relative z-30 flex-shrink-0 bg-slate-950/80 backdrop-blur-2xl border-r border-white/5 transition-all duration-300 ease-in-out flex flex-col ${isSidebarOpen ? 'w-72' : 'w-20'}`}>
        
        {/* Logo Area */}
        <div className="h-20 flex items-center px-6 border-b border-white/5">
          <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_cyan]">
            <Shield className="text-white fill-current" size={18} />
          </div>
          {isSidebarOpen && (
             <div className="ml-3">
               <h1 className="text-lg font-bold text-white tracking-wide leading-none">CYBERCOP</h1>
               <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase">TrustNet AI</span>
             </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id)}
              className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 group relative ${
                activeModule === item.id 
                  ? 'bg-gradient-to-r from-cyan-500/20 to-transparent text-cyan-400 border-l-2 border-cyan-400' 
                  : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <item.icon className={`w-6 h-6 flex-shrink-0 ${activeModule === item.id ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-200'}`} />
              
              {isSidebarOpen && (
                <div className="ml-4 text-left">
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className="block text-[10px] opacity-60 font-medium">{item.sub}</span>
                </div>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom Panel */}
        <div className="p-4 border-t border-white/5 bg-black/20">
          {isSidebarOpen ? (
            <div className="bg-slate-900 rounded-xl p-4 border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-300">SIMULATION MODE</span>
                <div className={`w-2 h-2 rounded-full ${isDemoMode ? 'bg-green-500 animate-pulse' : 'bg-slate-600'}`}></div>
              </div>
              <p className="text-[10px] text-slate-500 mb-3">
                {isDemoMode ? 'AI is generating mock threats for demo.' : 'Waiting for manual input.'}
              </p>
              <button 
                onClick={toggleDemo}
                className={`w-full py-2 rounded-lg text-xs font-bold transition-all ${
                  isDemoMode 
                  ? 'bg-green-500 text-white shadow-lg shadow-green-900/50' 
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {isDemoMode ? 'STOP DEMO' : 'START DEMO'}
              </button>
            </div>
          ) : (
             <div className="flex justify-center">
               <button onClick={toggleDemo} className={`p-2 rounded-lg ${isDemoMode ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                 <Zap size={20} />
               </button>
             </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-20 flex items-center justify-between px-8 bg-transparent">
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-slate-400 hover:text-white p-2 hover:bg-white/5 rounded-lg transition-colors">
            <Menu size={24} />
          </button>
          
          <div className="flex items-center space-x-6">
            <div className="flex flex-col items-end hidden md:flex">
              <span className="text-sm font-bold text-white">Security Admin</span>
              <span className="text-xs text-slate-400">Level 5 Access</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 transition-all cursor-pointer">
              <User size={20} />
            </div>
          </div>
        </header>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 scroll-smooth">
          <div className="max-w-7xl mx-auto pb-10">
            <div className="animate-fade-in">
              {renderModule()}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;