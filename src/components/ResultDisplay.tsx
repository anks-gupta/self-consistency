'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Sparkles, BrainCircuit, Cpu, Zap, CheckCircle2, Maximize2, X } from 'lucide-react';
import { OrchestrationResult, LLMResponse } from '@/lib/llm/types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ResultDisplayProps {
  result: OrchestrationResult;
}

export function ResultDisplay({ result }: ResultDisplayProps) {
  const [expandedResponse, setExpandedResponse] = useState<LLMResponse | null>(null);

  const getProviderIcon = (provider: string) => {
    switch (provider.toLowerCase()) {
      case 'openai': return <Cpu className="w-5 h-5 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" />;
      case 'claude': return <BrainCircuit className="w-5 h-5 text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.5)]" />;
      case 'gemini': return <Zap className="w-5 h-5 text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]" />;
      default: return <Bot className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Original Prompt */}
      <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-lg">
        <h2 className="text-sm font-semibold tracking-wide text-indigo-300 uppercase mb-3 flex items-center gap-2">
          <Bot className="w-4 h-4" />
          Your Prompt
        </h2>
        <p className="text-xl md:text-2xl text-white font-light leading-relaxed">
          {result.originalPrompt}
        </p>
      </div>

      {/* Final Synthesized Answer */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
        <Card className="relative bg-black/60 border-white/10 shadow-2xl backdrop-blur-2xl rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-white/5 bg-white/[0.02] pb-5 px-6 md:px-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                <CheckCircle2 className="w-8 h-8 text-indigo-400 drop-shadow-[0_0_10px_rgba(129,140,248,0.5)]" />
              </div>
              <div>
                <CardTitle className="text-3xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                  Synthesized Consensus
                </CardTitle>
                <CardDescription className="text-indigo-300/70 text-sm mt-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Evaluated and merged by {result.evaluatorModel}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-8 px-6 md:px-8">
            <div className="prose prose-invert prose-lg max-w-none prose-p:leading-relaxed prose-pre:bg-white/5 prose-pre:border prose-pre:border-white/10 text-neutral-300">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {result.finalSynthesizedAnswer}
              </ReactMarkdown>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Individual Model Responses */}
      <div>
        <div className="flex items-center gap-3 mb-6 px-2">
          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent flex-grow" />
          <h3 className="text-lg font-medium text-neutral-400 flex items-center gap-2">
            <Cpu className="w-4 h-4" />
            Raw Model Insights
          </h3>
          <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent flex-grow" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {result.responses.map((res: LLMResponse, index: number) => (
            <Card key={index} className="bg-white/[0.02] border-white/5 backdrop-blur-md flex flex-col hover:bg-white/[0.04] hover:border-white/10 transition-all duration-300 group">
              <CardHeader className="pb-4 border-b border-white/5 bg-white/[0.01]">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold flex items-center gap-2.5 text-white/90">
                    {getProviderIcon(res.provider)}
                    {res.provider}
                  </CardTitle>
                  <button 
                    onClick={() => setExpandedResponse(res)}
                    className="cursor-pointer p-1.5 rounded-md hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
                    title="Expand"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
                <CardDescription className="text-[11px] font-mono mt-1.5 text-neutral-500 group-hover:text-neutral-400 transition-colors">
                  {res.model}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-5 flex-grow relative">
                <div className="prose prose-invert prose-sm max-w-none text-neutral-400 max-h-[300px] overflow-y-auto pr-3 custom-scrollbar">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {res.content}
                  </ReactMarkdown>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Expanded Modal Overlay */}
      {expandedResponse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12 animate-in fade-in duration-200">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
            onClick={() => setExpandedResponse(null)}
          />
          <Card className="relative w-full max-w-4xl max-h-full flex flex-col bg-[#0a0a0a] border-white/10 shadow-2xl animate-in zoom-in-95 duration-200">
            <CardHeader className="border-b border-white/5 flex-shrink-0 flex flex-row items-center justify-between py-4">
              <div>
                <CardTitle className="text-xl font-bold flex items-center gap-3 text-white">
                  {getProviderIcon(expandedResponse.provider)}
                  {expandedResponse.provider} Output
                </CardTitle>
                <CardDescription className="font-mono mt-1 text-xs">
                  {expandedResponse.model}
                </CardDescription>
              </div>
              <button 
                onClick={() => setExpandedResponse(null)}
                className="cursor-pointer p-2 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </CardHeader>
            <CardContent className="overflow-y-auto p-6 md:p-8 custom-scrollbar">
              <div className="prose prose-invert prose-lg max-w-none prose-p:leading-relaxed prose-pre:bg-white/5 prose-pre:border prose-pre:border-white/10 text-neutral-300">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {expandedResponse.content}
                </ReactMarkdown>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
