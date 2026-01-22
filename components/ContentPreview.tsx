
import React, { useState } from 'react';
import { DesignIdea } from '../types';

interface ContentPreviewProps {
  content: { text: string; designIdea: DesignIdea; variants?: { platform: string; text: string }[] } | null;
  onCopy: (text?: string) => void;
  onClear: () => void;
}

const ContentPreview: React.FC<ContentPreviewProps> = ({ content, onCopy, onClear }) => {
  const [activeTab, setActiveTab] = useState<'text' | 'design' | 'preview'>('text');

  if (!content) return null;

  const formatMyanmarText = (text: string) => {
    if (!text) return null;
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-black text-white px-1 bg-indigo-500/20 rounded">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return part;
    });
  };

  return (
    <div className="mt-12 bg-slate-900/80 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden animate-in zoom-in duration-500">
      {/* Header with Tabs */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900">
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveTab('text')}
            className={`flex flex-col items-start transition-all ${activeTab === 'text' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
          >
            <h3 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em]">Draft</h3>
            <span className="text-[9px] text-slate-500 font-bold uppercase">မူကြမ်း</span>
          </button>
          <button 
            onClick={() => setActiveTab('preview')}
            className={`flex flex-col items-start transition-all ${activeTab === 'preview' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
          >
            <h3 className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em]">Mockup</h3>
            <span className="text-[9px] text-slate-500 font-bold uppercase">ပုံစံငယ်</span>
          </button>
          <button 
            onClick={() => setActiveTab('design')}
            className={`flex flex-col items-start transition-all ${activeTab === 'design' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
          >
            <h3 className="text-[10px] font-black text-pink-400 uppercase tracking-[0.2em]">Brand Guide</h3>
            <span className="text-[9px] text-slate-500 font-bold uppercase">ဒီဇိုင်းလမ်းညွှန်</span>
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          {activeTab === 'text' && (
            <button
              onClick={() => onCopy()}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black uppercase rounded-xl transition-all flex items-center gap-2 shadow-lg shadow-indigo-600/20"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg>
              Copy Content
            </button>
          )}
          <button
            onClick={onClear}
            className="p-2 text-slate-500 hover:text-red-400 transition-colors bg-slate-800 rounded-xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>
      </div>

      <div className="p-8">
        {activeTab === 'text' ? (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="text-slate-300 whitespace-pre-wrap font-medium leading-relaxed text-base">
              {content.text}
            </div>
            
            {content.variants && content.variants.length > 0 && (
              <div className="pt-8 border-t border-slate-800">
                <h4 className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-4">Cross-Platform Variants | အခြားဗားရှင်းများ</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {content.variants.map((v, i) => (
                    <div key={i} className="p-4 bg-slate-800/40 rounded-2xl border border-slate-700/30 group">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black text-slate-400 uppercase">{v.platform}</span>
                        <button onClick={() => onCopy(v.text)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-white transition-all">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"/></svg>
                        </button>
                      </div>
                      <p className="text-xs text-slate-300 line-clamp-3">{v.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : activeTab === 'preview' ? (
          <div className="flex justify-center items-center py-10 animate-in zoom-in-95 duration-300">
             {/* Simulated Mobile Device Preview */}
             <div className="w-full max-w-sm bg-white rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden aspect-[9/16] relative text-black">
                <div className="h-6 w-32 bg-slate-800 absolute top-0 left-1/2 -translate-x-1/2 rounded-b-2xl z-20"></div>
                <div className="h-full w-full overflow-y-auto bg-slate-100 flex flex-col pt-8">
                  {/* Platform Specific Header Mock */}
                  <div className="px-4 flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-slate-300"></div>
                    <div>
                      <div className="h-3 w-24 bg-slate-300 rounded mb-1"></div>
                      <div className="h-2 w-16 bg-slate-200 rounded"></div>
                    </div>
                  </div>
                  {/* Content Area */}
                  <div className="px-4 space-y-3 pb-8">
                    <div className="aspect-square w-full rounded-2xl mb-4 flex items-center justify-center text-center p-6 border-2 border-dashed border-slate-300" style={{backgroundColor: content.designIdea.colorPalette[0] + '20'}}>
                      <span className="text-xs font-bold text-slate-500 italic">
                        Visual Concept:<br/>{content.designIdea.concept}
                      </span>
                    </div>
                    <div className="text-sm leading-relaxed whitespace-pre-wrap">
                      {content.text.substring(0, 300)}...
                    </div>
                    <div className="text-indigo-600 font-bold text-xs">#Marketing #LocalVibes #Success</div>
                  </div>
                </div>
             </div>
          </div>
        ) : (
          <div className="space-y-10 animate-in slide-in-from-right-4 duration-300">
            {/* Concept Summary */}
            <div className="bg-slate-800/30 p-6 rounded-2xl border border-slate-700/50">
              <div className="flex items-center gap-2 mb-3 text-pink-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
                <h4 className="text-xs font-black uppercase tracking-widest">Visual Strategy | စိတ်ကူး</h4>
              </div>
              <p className="text-slate-200 text-base leading-relaxed">
                {formatMyanmarText(content.designIdea.concept)}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {/* Designer Checklist */}
               <div className="md:col-span-2 space-y-4">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Action Steps | ဒီဇိုင်နာအတွက် အဆင့်များ
                </h4>
                <div className="bg-slate-800/20 p-6 rounded-3xl border border-slate-800/50 space-y-4">
                  {content.designIdea.steps.map((step, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-400 shrink-0 border border-slate-700">
                        {i + 1}
                      </span>
                      <p className="text-sm text-slate-300 leading-snug">{formatMyanmarText(step)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Color Palette */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                  Palette | အရောင်များ
                </h4>
                <div className="flex flex-col gap-3">
                  {content.designIdea.colorPalette.map((color, idx) => (
                    <div key={idx} className="group flex items-center gap-2 bg-slate-800/50 p-2 pr-4 rounded-xl border border-slate-700/50 transition-all hover:bg-slate-800">
                      <div 
                        className="w-10 h-10 rounded-lg border border-slate-700 shadow-lg shrink-0" 
                        style={{ backgroundColor: color }}
                      />
                      <span className="text-xs font-mono text-slate-400 uppercase tracking-tighter">
                        {color}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Typography */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                  Typography | စာလုံးဒီဇိုင်း
                </h4>
                <div className="flex items-start gap-4 p-4 bg-slate-800/20 rounded-2xl border border-slate-800/50">
                  <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"/></svg>
                  </div>
                  <p className="text-sm font-medium text-slate-200 leading-relaxed">
                    {formatMyanmarText(content.designIdea.typography)}
                  </p>
                </div>
              </div>

              {/* Layout & Composition */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Layout | နေရာချထားပုံ
                </h4>
                <div className="flex items-start gap-4 p-4 bg-slate-800/20 rounded-2xl border border-slate-800/50">
                  <div className="p-2 bg-orange-500/10 rounded-lg text-orange-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"/></svg>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {formatMyanmarText(content.designIdea.layout)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentPreview;
