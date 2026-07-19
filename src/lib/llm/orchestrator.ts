import { LLMProvider, LLMResponse, OrchestrationResult } from './types';
import { OpenAIProvider } from './providers/openai';
import { ClaudeProvider } from './providers/claude';
import { GeminiProvider } from './providers/gemini';

export class OrchestratorService {
  private providers: LLMProvider[];
  private evaluator: ClaudeProvider;

  constructor() {
    this.providers = [
      new OpenAIProvider(),
      new ClaudeProvider(),
      new GeminiProvider(),
    ];
    this.evaluator = new ClaudeProvider(); // Using Claude as the designated evaluator
  }

  async generateSelfConsistentResponse(prompt: string): Promise<OrchestrationResult> {
    // 1. Run all models concurrently using Promise.allSettled to prevent one failure from stopping the rest
    const results = await Promise.allSettled(
      this.providers.map((provider) => provider.generate(prompt))
    );

    // 2. Filter out failed responses
    const successfulResponses: LLMResponse[] = [];
    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        successfulResponses.push(result.value);
      } else {
        // We gracefully ignore failures to allow other models to succeed
        // In a strict production environment, this would be logged to a monitoring service.
      }
    });

    if (successfulResponses.length === 0) {
      throw new Error('All models failed to generate a response. Please check your API keys and try again.');
    }

    // 3. Evaluate and synthesize the final answer
    const finalAnswer = await this.evaluator.evaluate(prompt, successfulResponses);

    return {
      originalPrompt: prompt,
      responses: successfulResponses,
      finalSynthesizedAnswer: finalAnswer,
      evaluatorModel: 'Claude',
    };
  }
}
