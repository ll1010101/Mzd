
import React, { useState, useCallback } from 'react';
import htm from 'htm';
import { ALL_QUOTES } from './constants.js';
import QuoteDisplay from './components/QuoteDisplay.js';

const html = htm.bind(React.createElement);

const App = () => {
  const [quote, setQuote] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(null); // 'quote' | 'link' | null

  const generateQuote = useCallback(() => {
    setIsLoading(true);
    setCopied(null);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * ALL_QUOTES.length);
      setQuote(ALL_QUOTES[randomIndex]);
      setIsLoading(false);
    }, 400);
  }, []);

  const copyToClipboard = (type) => {
    if (type === 'quote' && !quote) return;
    
    const text = type === 'quote' 
      ? `${quote.content} —— ${quote.source} ${quote.year || ''}`
      : window.location.href;

    navigator.clipboard.writeText(text).then(() => {
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  return html`
    <div class="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-[#fcfaf2]">
      <!-- 装饰性背景 -->
      <div class="fixed inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center overflow-hidden">
         <span class="text-[40rem] font-black text-red-900 leading-none select-none">泽</span>
      </div>

      <main class="w-full max-w-4xl bg-white shadow-2xl rounded-sm border-t-8 border-[#c41e3a] relative z-10 quote-card overflow-hidden">
        <header class="bg-[#c41e3a] px-6 py-8 md:py-10 flex flex-col items-center border-b-4 border-[#d4af37]/30">
          <div class="absolute top-4 right-4 flex space-x-2">
            <button 
              onClick=${() => copyToClipboard('link')}
              class="bg-white/10 hover:bg-white/20 text-white/80 p-2 rounded-full transition-colors group relative"
              title="分享网页链接"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
              </svg>
              ${copied === 'link' && html`<span class="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded">已复制链接</span>`}
            </button>
          </div>
          
          <h1 class="text-2xl md:text-5xl font-black text-white tracking-[0.2em] md:tracking-[0.3em] drop-shadow-lg text-center">
              红色经典语录
          </h1>
          <div class="mt-4 h-1 w-24 md:w-32 bg-[#d4af37]"></div>
          <p class="mt-4 text-white/80 text-[10px] md:text-xs tracking-widest uppercase text-center px-4">
            权威文献精选 · 跨越时空的真理光芒
          </p>
        </header>

        <div class="py-2 md:py-6">
            <${QuoteDisplay} quote=${quote} isLoading=${isLoading} />
        </div>

        <footer class="p-6 md:p-10 border-t border-gray-100 bg-gray-50/50">
          <div class="flex flex-col md:flex-row items-center justify-center gap-4 w-full">
            <button
              onClick=${generateQuote}
              disabled=${isLoading}
              class="w-full md:w-auto group relative px-8 md:px-12 py-4 md:py-6 bg-[#c41e3a] text-white font-black text-lg md:text-2xl rounded-sm shadow-[0_6px_0_0_#9a162d] active:translate-y-1 active:shadow-none hover:bg-[#d42240] transition-all flex items-center justify-center space-x-4 disabled:opacity-50"
            >
              <span>${isLoading ? '正在翻阅...' : '随机摘抄'}</span>
              ${!isLoading && html`
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              `}
            </button>

            ${quote && html`
              <button
                onClick=${() => copyToClipboard('quote')}
                class="w-full md:w-auto px-8 py-4 md:py-6 border-2 border-[#c41e3a] text-[#c41e3a] font-bold text-lg md:text-xl rounded-sm hover:bg-red-50 transition-colors flex items-center justify-center space-x-2"
              >
                <span>${copied === 'quote' ? '已复制内容' : '点击分享语录'}</span>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
            `}
          </div>
          
          <div class="mt-8 flex flex-col items-center">
            <p class="text-gray-400 text-[10px] text-center font-bold uppercase tracking-[0.4em]">
                实事求是 · 敢于胜利 · 开放使用
            </p>
          </div>
        </footer>
      </main>
    </div>
  `;
};

export default App;
