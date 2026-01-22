
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'generator' | 'history';
  onTabChange: (tab: 'generator' | 'history') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 border-r border-slate-800 bg-slate-900/50 flex flex-col hidden md:flex">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-600/30">L</div>
            <h1 className="text-xl font-bold tracking-tight text-white">LinguistAI</h1>
          </div>

          <nav className="space-y-2">
            <button
              onClick={() => onTabChange('generator')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === 'generator' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
              <span className="flex flex-col items-start leading-tight">
                <span className="text-sm font-semibold">Create Content</span>
                <span className="text-[10px] opacity-70">ကွန်တင့်ဖန်တီးမယ်</span>
              </span>
            </button>
            <button
              onClick={() => onTabChange('history')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === 'history' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <span className="flex flex-col items-start leading-tight">
                <span className="text-sm font-semibold">History</span>
                <span className="text-[10px] opacity-70">ဖန်တီးခဲ့တာများ</span>
              </span>
            </button>
          </nav>
        </div>

        <div className="mt-auto p-6 space-y-4">
          <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <p className="text-[10px] font-bold text-indigo-400 uppercase mb-2 tracking-widest">Localized Focus</p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Native EN+MM mixed language support. Optimized for modern Myanmar culture.
            </p>
          </div>
          <div className="text-[10px] text-slate-500 text-center font-medium">
            &copy; 2026 LinguistAI SaaS
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/20">
        <header className="sticky top-0 z-30 flex items-center justify-between px-8 py-4 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
          <div className="flex items-center gap-2 md:hidden">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-white">L</div>
          </div>
          <div className="flex-1 md:flex-initial">
             <h2 className="text-sm font-bold text-slate-100 uppercase tracking-widest">
               {activeTab === 'generator' ? 'Content Engine | စက်ဝန်း' : 'Projects | မှတ်တမ်း'}
             </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-[10px] font-bold rounded-full border border-indigo-500/20 uppercase tracking-tighter">
              Pro Account
            </div>
            <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full border-2 border-slate-800"></div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
