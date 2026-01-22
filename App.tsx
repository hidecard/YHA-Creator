
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import ContentForm from './components/ContentForm';
import ContentPreview from './components/ContentPreview';
import HistoryList from './components/HistoryList';
import { ContentConfig, GeneratedContent } from './types';
import { generateContent } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'generator' | 'history'>('generator');
  const [currentOutput, setCurrentOutput] = useState<{ text: string; designIdea: any; variants?: any[] } | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [history, setHistory] = useState<GeneratedContent[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('linguistai_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('linguistai_history', JSON.stringify(history));
  }, [history]);

  const handleGenerate = async (config: ContentConfig) => {
    setIsLoading(true);
    setError(null);
    setCurrentOutput(null);
    
    try {
      const result = await generateContent(config);
      if (result) {
        setCurrentOutput(result);
        
        const newEntry: GeneratedContent = {
          id: Math.random().toString(36).substring(7),
          platform: config.platform,
          type: config.type,
          tone: config.tone,
          topic: config.topic,
          text: result.text,
          designIdea: result.designIdea,
          variants: result.variants,
          timestamp: Date.now(),
        };
        setHistory(prev => [newEntry, ...prev]);
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text?: string) => {
    const targetText = text || currentOutput?.text;
    if (targetText) {
      navigator.clipboard.writeText(targetText);
      // Using a custom elegant alert might be better, but native for now
      alert("Copied to clipboard! | ကူးယူပြီးပါပြီ!");
    }
  };

  const handleDeleteHistory = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleSelectHistoryItem = (item: GeneratedContent) => {
    setCurrentOutput({ text: item.text, designIdea: item.designIdea, variants: item.variants });
    setActiveTab('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'generator' ? (
        <div className="max-w-4xl mx-auto">
          {error && (
            <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl flex items-center gap-3 font-bold text-sm">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              {error}
            </div>
          )}

          <ContentForm onGenerate={handleGenerate} isLoading={isLoading} />
          
          <ContentPreview 
            content={currentOutput} 
            onCopy={handleCopy} 
            onClear={() => setCurrentOutput(null)} 
          />
        </div>
      ) : (
        <div className="max-w-6xl mx-auto">
          <header className="mb-12">
            <div className="flex flex-col">
              <h1 className="text-4xl font-black text-white mb-2 tracking-tighter uppercase">Recent Projects</h1>
              <span className="text-lg text-slate-500 font-bold">အရင်က ဖန်တီးခဲ့တာများ</span>
            </div>
            <p className="text-slate-400 font-medium mt-4">Manage and reuse your localized content and design ideas.</p>
          </header>
          
          <HistoryList 
            history={history} 
            onDelete={handleDeleteHistory} 
            onSelect={handleSelectHistoryItem} 
          />
        </div>
      )}
    </Layout>
  );
};

export default App;
