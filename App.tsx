
import React, { useState, useCallback } from 'react';
import { Quote } from './types.ts';
import { ALL_QUOTES } from './constants.ts';
import QuoteDisplay from './components/QuoteDisplay.tsx';

const App: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateQuote = useCallback(() => {
    setIsLoading(true);
    // 模拟一个短促的加载动画感
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * ALL_QUOTES.length);
      setQuote({
        ...ALL_QUOTES[randomIndex],
        urls: []
      });
      setIsLoading(false);
    }, 300);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-[#fcfaf2]">
      {/* 装饰性底纹 */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center overflow-hidden">
         <span className="text-[40rem] font-black text-red-900 leading-none select-none">泽</span>
      </div>

      <main className="w-full max-w-4xl bg-white shadow-2xl rounded-sm border-t-8 border-[#c41e3a] relative z-10">
        <header className="bg-[#c41e3a] px-8 py-10 flex flex-col items-center border-b-4 border-[#d4af37]/30">
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-[0.3em] drop-shadow-lg text-center">
              红色经典语录
          </h1>
          <div className="mt-4 h-1 w-32 bg-[#d4af37]"></div>
          <p className="mt-4 text-white/70 text-xs tracking-widest uppercase">
            权威文献摘抄 · 实事求是
          </p>
        </header>

        <div className="py-6">
            <QuoteDisplay quote={quote} isLoading={isLoading} />
        </div>

        <footer className="p-10 flex flex-col items-center border-t border-gray-100 bg-gray-50/30">
          <button
            onClick={generateQuote}
            disabled={isLoading}
            className="group relative px-12 md:px-20 py-6 bg-[#c41e3a] text-white font-black text-2xl rounded-sm shadow-[0_8px_0_0_#9a162d] active:translate-y-1 active:shadow-none hover:bg-[#d42240] transition-all flex items-center space-x-6 disabled:opacity-50"
          >
            <span className="tracking-[0.4em]">{isLoading ? '查阅中...' : '随机摘抄语录'}</span>
            {!isLoading && (
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
               </svg>
            )}
          </button>
          
          <div className="mt-10">
            <p className="text-gray-400 text-xs text-center font-bold uppercase tracking-[0.5em]">
                不忘初心 · 牢记使命
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
