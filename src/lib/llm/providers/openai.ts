import OpenAI from 'openai';
import { LLMProvider, LLMResponse } from '../types';
import { SYSTEM_PROMPT, MAX_TOKENS } from '../constants';

export class OpenAIProvider implements LLMProvider {
  name = 'OpenAI';
  private client: OpenAI;
  private model = 'gpt-4o-mini';

  constructor() {
    this.client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || '',
    });
  }

  async generate(prompt: string): Promise<LLMResponse> {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY is not set');
    }

    const response = await this.client.chat.completions.create({
      model: this.model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: MAX_TOKENS,
    });

    return {
      provider: this.name,
      model: this.model,
      content: response.choices[0].message.content || '',
    };
  }
}
