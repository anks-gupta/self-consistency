import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Bot, Sparkles, ArrowRight } from 'lucide-react';

interface PromptInputProps {
  prompt: string;
  setPrompt: (value: string) => void;
  isLoading: boolean;
  onSubmit: () => void;
}

export function PromptInput({ prompt, setPrompt, isLoading, onSubmit }: PromptInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <Card className="bg-white/[0.02] border-white/10 shadow-2xl backdrop-blur-xl overflow-hidden group animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
      <CardHeader className="border-b border-white/5 pb-4">
        <CardTitle className="text-xl font-medium tracking-wide flex items-center gap-2">
          <Bot className="w-5 h-5 text-indigo-400" />
          What would you like to explore?
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-6">
          <div className="relative">
            <Textarea
              placeholder="Ask a complex question... (Press Enter to submit, Shift+Enter for new line)"
              className="min-h-[140px] resize-y text-lg p-5 bg-black/40 border-white/10 focus-visible:ring-1 focus-visible:ring-indigo-500/50 rounded-xl text-white placeholder:text-neutral-600 transition-all"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
            />
          </div>
          <div className="flex justify-end">
            <div className={isLoading || !prompt.trim() ? "cursor-not-allowed w-full sm:w-auto" : "w-full sm:w-auto"}>
              <Button 
                onClick={onSubmit} 
                size="lg" 
                disabled={isLoading || !prompt.trim()} 
                className="w-full sm:w-auto rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-500/50 shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all duration-300 group-hover:scale-[1.02]"
              >
                {isLoading ? (
                  <>
                    <Bot className="w-5 h-5 mr-2 animate-bounce" />
                    Generating Consensus...
                  </>
                ) : (
                  <>
                    Generate Consensus
                    <Sparkles className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
