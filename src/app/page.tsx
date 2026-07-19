'use client';

import { useState } from 'react';
import { AlertCircle, Sparkles } from 'lucide-react';
import { OrchestrationResult } from '@/lib/llm/types';
import { PromptInput } from '@/components/PromptInput';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { ResultDisplay } from '@/components/ResultDisplay';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OrchestrationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate response');
      }

      setResult(data);
      setPrompt(''); // Clear the input after a successful response
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#030712] relative overflow-hidden font-sans text-neutral-100 selection:bg-indigo-500/30">
      
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 md:py-20 space-y-12">
        
        {/* Header */}
        <header className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-1000">
          <div className="inline-flex items-center justify-center p-3 bg-white/5 border border-white/10 rounded-2xl mb-2 shadow-2xl backdrop-blur-md">
            <Sparkles className="w-8 h-8 text-indigo-400 animate-pulse" />
          </div>
          <h1 className="text-5xl font-black tracking-tighter md:text-7xl bg-gradient-to-br from-white via-white/90 to-white/40 bg-clip-text text-transparent drop-shadow-sm">
            Consensus AI
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto font-light leading-relaxed">
            Harness the intelligence of multiple cutting-edge models simultaneously. We aggregate insights from <span className="text-white font-medium">OpenAI, Claude, and Gemini</span> to synthesize the ultimate answer.
          </p>
        </header>

        {/* Input Section */}
        <PromptInput 
          prompt={prompt} 
          setPrompt={setPrompt} 
          isLoading={isLoading} 
          onSubmit={handleSubmit} 
        />

        {/* Error State */}
        {error && (
          <div className="p-5 rounded-2xl bg-red-950/40 border border-red-500/20 text-red-400 flex items-start gap-4 backdrop-blur-md animate-in fade-in zoom-in-95 duration-300">
            <AlertCircle className="w-6 h-6 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-red-300">Generation Failed</h3>
              <p className="text-sm opacity-90 mt-1 leading-relaxed">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && <LoadingSkeleton />}

        {/* Results State */}
        {result && !isLoading && <ResultDisplay result={result} />}
      </div>
    </main>
  );
}
