
import React from 'react';
import { GeneratedContent } from '../types';

interface HistoryListProps {
  history: GeneratedContent[];
  onSelect: (content: GeneratedContent) => void;
  onDelete: (id: string) => void;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, onSelect, onDelete }) => {
  if (history.length === 0) {
    return (
      <div className="text-center py-24 bg-slate-900/30 rounded-3xl border-2 border-dashed border-slate-800">
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-1">No Projects Found</p>
        <p className="text-slate-600 text-[10px] font-medium uppercase tracking-tighter">မှတ်တမ်းများ မရှိသေးပါ။</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-700">
      {history.map((item) => (
        <div
          key={item.id}
          className="group bg-slate-900 border border-slate-800 rounded-3xl p-6 hover:border-indigo-500/50 transition-all flex flex-col justify-between hover:shadow-2xl hover:shadow-indigo-500/5"
        >
          <div>
            <div className="flex justify-between items-start mb-4">
              <span className="px-2 py-1 bg-indigo-500/10 text-indigo-400 text-[10px] font-black uppercase rounded-md border border-indigo-500/20 tracking-tighter">
                {item.platform} • {item.type}
              </span>
              <button
                onClick={(e) => { e.stopPropagation(); onDelete(item.id); }}
                className="text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 p-1.5 rounded-lg"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
            <h4 className="text-slate-200 font-black mb-2 line-clamp-1 text-sm tracking-tight">{item.topic}</h4>
            <p className="text-slate-400 text-[11px] line-clamp-3 mb-4 leading-relaxed italic">{item.text}</p>
          </div>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-800/50">
            <span className="text-[10px] text-slate-500 font-bold uppercase">
              {new Date(item.timestamp).toLocaleDateString()}
            </span>
            <button
              onClick={() => onSelect(item)}
              className="text-indigo-400 hover:text-indigo-300 text-[10px] font-black uppercase tracking-widest transition-colors"
            >
              Details | ကြည့်မယ် →
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HistoryList;
