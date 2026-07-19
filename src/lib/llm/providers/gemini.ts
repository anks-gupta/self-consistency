import { GoogleGenAI } from '@google/genai';
import { LLMProvider, LLMResponse } from '../types';
import { SYSTEM_PROMPT, MAX_TOKENS } from '../constants';

export class GeminiProvider implements LLMProvider {
  name = 'Gemini';
  private client: GoogleGenAI;
  private model = 'gemini-2.5-flash';

  constructor() {
    this.client = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY || '',
    });
  }

  async generate(prompt: string): Promise<LLMResponse> {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not set');
    }

    const response = await this.client.models.generateContent({
      model: this.model,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        maxOutputTokens: MAX_TOKENS,
      },
    });

    return {
      provider: this.name,
      model: this.model,
      content: response.text || '',
    };
  }
}
