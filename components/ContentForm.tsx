
import React, { useState } from 'react';
import { ContentConfig, Platform, ContentType, Tone, Length, LocalContext } from '../types';
import { PLATFORMS, CONTENT_TYPES, TONES, LENGTHS, CONTENT_TYPES_LABELS, LOCAL_CONTEXTS } from '../constants';

interface ContentFormProps {
  onGenerate: (config: ContentConfig) => void;
  isLoading: boolean;
}

const ContentForm: React.FC<ContentFormProps> = ({ onGenerate, isLoading }) => {
  const [config, setConfig] = useState<ContentConfig>({
    platform: 'Facebook',
    type: 'Post',
    tone: 'Friendly',
    length: 'Medium',
    topic: '',
    keywords: '',
    targetAudience: '',
    localContext: 'General',
    generateVariants: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!config.topic) return;
    onGenerate(config);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Column: Platform & Context */}
        <div className="space-y-6">
          <section>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Platform | အသုံးပြုမည့် ပလက်ဖောင်း</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PLATFORMS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setConfig({ ...config, platform: p.value })}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                    config.platform === p.value
                      ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 shadow-[0_0_15px_rgba(79,70,229,0.1)]'
                      : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  {p.icon}
                  <span className="text-[10px] mt-2 font-bold uppercase tracking-tighter text-center">{p.value}</span>
                </button>
              ))}
            </div>
          </section>

          <section>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest">Local Context | ဒေသအခြေအနေ</label>
              <span className="text-[10px] text-indigo-400 font-bold uppercase">Localized ✨</span>
            </div>
            <select
              value={config.localContext}
              onChange={(e) => setConfig({ ...config, localContext: e.target.value as LocalContext })}
              className="w-full bg-slate-900 border border-slate-800 text-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            >
              {LOCAL_CONTEXTS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
            <p className="text-[9px] text-slate-500 mt-1.5 ml-1">
              {LOCAL_CONTEXTS.find(c => c.value === config.localContext)?.description}
            </p>
          </section>

          <section>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Topic or Concept | အကြောင်းအရာ</label>
            <textarea
              required
              value={config.topic}
              onChange={(e) => setConfig({ ...config, topic: e.target.value })}
              placeholder="Example: Yangon coffee shop opening promotion... (ဥပမာ- ရန်ကုန်ဆိုင်သစ်ဖွင့်ပွဲ အစီအစဉ်...)"
              className="w-full bg-slate-900 border border-slate-800 text-slate-200 rounded-2xl px-4 py-3 h-40 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none placeholder:text-slate-600"
            />
          </section>
        </div>

        {/* Right Column: Style & SEO */}
        <div className="space-y-6">
          <section>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Tone & Vibe | ခံစားချက် အသံနေအထား</label>
            <div className="grid grid-cols-1 gap-2 max-h-52 overflow-y-auto pr-2 custom-scrollbar">
              {TONES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setConfig({ ...config, tone: t.value })}
                  className={`flex items-start gap-3 p-3 rounded-xl border transition-all relative overflow-hidden ${
                    config.tone === t.value
                      ? `${t.color} ring-1 ring-inset ring-current`
                      : 'bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800/50'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${config.tone === t.value ? 'bg-current/10' : 'bg-slate-800 text-slate-400'}`}>
                    {t.icon}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-bold tracking-tight">{t.label}</span>
                    <span className="text-[10px] opacity-70 mt-0.5 leading-tight">{t.description}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Length | အရှည်</label>
              <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                {LENGTHS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setConfig({ ...config, length: l })}
                    className={`flex-1 py-1.5 text-[10px] font-bold uppercase rounded-lg transition-all ${
                      config.length === l ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Content Type | အမျိုးအစား</label>
              <select
                value={config.type}
                onChange={(e) => setConfig({ ...config, type: e.target.value as ContentType })}
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-xs"
              >
                {CONTENT_TYPES.map(t => <option key={t} value={t}>{CONTENT_TYPES_LABELS[t]}</option>)}
              </select>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-2xl group hover:border-indigo-500/30 transition-all">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-200">Cross-Platform Variants</span>
                <span className="text-[10px] text-slate-500">Generate teasers for other platforms</span>
              </div>
              <button
                type="button"
                onClick={() => setConfig({ ...config, generateVariants: !config.generateVariants })}
                className={`w-12 h-6 rounded-full transition-all relative ${config.generateVariants ? 'bg-indigo-600' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-all ${config.generateVariants ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>
          </section>
        </div>
      </div>

      <div className="pt-4">
        <button
          disabled={isLoading}
          type="submit"
          className="w-full py-4.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-black rounded-2xl shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-3 text-lg uppercase tracking-wider"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Optimizing with Local Context...</span>
            </>
          ) : (
            <>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              <span>Generate Content | ထုတ်လုပ်မယ်</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default ContentForm;
