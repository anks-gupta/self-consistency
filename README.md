# Multi-Model Consensus Engine (Self-Consistency)

This is a **UI-based** web application that demonstrates an advanced implementation of the **Self-Consistency technique** in Generative AI. 

### Core Project Information:
- **Interface Type:** UI-Based (built with Next.js and Tailwind CSS).
- **Models/Providers Used:** 
  - OpenAI (`gpt-4o-mini`)
  - Anthropic (`claude-3-haiku-20240307`)
  - Google (`gemini-1.5-flash`)
- **How It Works / Self-Consistency Flow:** 
  Instead of relying on a single AI, the application queries three distinct models concurrently with the exact same prompt. It collects their diverse insights, and then passes those raw responses (blind/anonymized) to a designated evaluator model. The evaluator fact-checks the inputs, identifies the strongest reasoning, and synthesizes a final, highly accurate consensus answer.

## ✨ Features

- **Concurrent Multi-Model Execution**: Queries OpenAI, Anthropic Claude, and Google Gemini simultaneously to minimize latency.
- **Blind Meta-Evaluation**: The evaluator model receives anonymized responses (e.g., `Model_1`, `Model_2`) to completely eliminate implicit bias towards its own generation style.
- **Unified Formatting**: All models are strictly instructed via the system prompt to output well-structured Markdown, ensuring a level playing field for evaluation.
- **In-Memory Rate Limiting**: Built-in backend rate limiter (5 requests/minute per IP) prevents API abuse in production environments.
- **Stunning UI/UX**: 
  - Sleek dark-mode aesthetic featuring glassmorphism and subtle micro-animations.
  - Fully integrated **Markdown rendering** for both the final consensus and raw model outputs (supporting tables, lists, and code blocks).
  - Responsive **Expand Modal** that allows users to seamlessly read individual model outputs in a full-screen view.

## ⚙️ How It Works

1. **User Input**: A user submits a prompt via the Next.js frontend.
2. **Parallel Generation**: The backend triggers OpenAI, Claude, and Gemini concurrently.
3. **Anonymized Evaluation**: The raw responses are stripped of their provider labels and sent to the Evaluator (Claude) in a blind-review meta-prompt.
4. **Synthesis**: The evaluator analyzes the inputs, fact-checks inconsistencies, identifies the strongest points, and generates a refined, definitive answer.
5. **Display**: The UI dynamically clears the input box, displays the original context, and gracefully presents both the synthesized consensus and the raw model breakdowns.

## 🛠️ Tech Stack

- **Framework**: [Next.js (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & [Shadcn UI](https://ui.shadcn.com/)
- **Markdown**: `react-markdown` & `@tailwindcss/typography`
- **AI SDKs**: `openai`, `@anthropic-ai/sdk`, `@google/genai`

## 🚀 Setup & Local Development

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Create a `.env` file in the root directory and add your API keys:
   ```env
   OPENAI_API_KEY=your_openai_key
   ANTHROPIC_API_KEY=your_anthropic_key
   GEMINI_API_KEY=your_gemini_key
   RATE_LIMIT_MAX=5
   RATE_LIMIT_WINDOW_MS=60000
   ```

3. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🏗️ Design Patterns Used

- **Strategy Pattern**: Abstracted the LLM providers (`LLMProvider` interface) to easily swap or add new models without changing orchestration logic.
- **Facade Pattern**: The `OrchestratorService` acts as a facade, hiding the complexity of parallel execution, error handling, anonymization, and synthesis from the Next.js API route.
- **Client-Server Separation**: The frontend remains strictly responsible for UI state, while the Next.js API route handles the secure execution of API calls, preventing secret leakage.
