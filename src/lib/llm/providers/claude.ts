import Anthropic from '@anthropic-ai/sdk';
import { LLMProvider, LLMResponse } from '../types';
import { SYSTEM_PROMPT, MAX_TOKENS } from '../constants';

export class ClaudeProvider implements LLMProvider {
  name = 'Claude';
  private client: Anthropic;
  private model = 'claude-haiku-4-5-20251001';

  constructor() {
    this.client = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY || '',
    });
  }

  async generate(prompt: string): Promise<LLMResponse> {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error('ANTHROPIC_API_KEY is not set');
    }

    const response = await this.client.messages.create({
      model: this.model,
      max_tokens: MAX_TOKENS,
      temperature: 0.7,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: prompt }],
    });

    // Handle the ContentBlock array correctly
    const textBlock = response.content.find((block) => block.type === 'text');
    const content = textBlock && 'text' in textBlock ? textBlock.text : '';

    return {
      provider: this.name,
      model: this.model,
      content,
    };
  }

  // Specialized method for the evaluator role
  async evaluate(originalPrompt: string, responses: LLMResponse[]): Promise<string> {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error('ANTHROPIC_API_KEY is not set');
    }

    let metaPrompt = `You are an expert AI evaluator. A user asked the following question:\n\n<user_prompt>\n${originalPrompt}\n</user_prompt>\n\n`;
    metaPrompt += `I have collected answers from several different AI models. Your task is to analyze these responses, identify the strongest points, correct any inconsistencies or errors, and synthesize the best possible final response.\n\n`;
    metaPrompt += `Here are the responses:\n\n`;

    responses.forEach((resp, index) => {
      metaPrompt += `<response id="Model_${index + 1}">\n${resp.content}\n</response>\n\n`;
    });

    metaPrompt += `Please provide your final synthesized answer below. Do not mention that you are synthesizing from other models, just provide the best answer directly to the user.`;

    const response = await this.client.messages.create({
      model: this.model,
      max_tokens: MAX_TOKENS,
      temperature: 0.5,
      messages: [{ role: 'user', content: metaPrompt }],
    });

    const textBlock = response.content.find((block) => block.type === 'text');
    return textBlock && 'text' in textBlock ? textBlock.text : '';
  }
}
