export interface LLMResponse {
  provider: string;
  content: string;
  model: string;
}

export interface LLMProvider {
  name: string;
  generate(prompt: string): Promise<LLMResponse>;
}

export interface OrchestrationResult {
  originalPrompt: string;
  responses: LLMResponse[];
  finalSynthesizedAnswer: string;
  evaluatorModel: string;
}
