import { NextResponse } from 'next/server';
import { OrchestratorService } from '@/lib/llm/orchestrator';

// Simple in-memory rate limiter (Note: In a distributed Vercel environment, 
// this is per-serverless-container, but it's great for basic protection in an assignment)
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();
const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX) || 5; 
const RATE_LIMIT_WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS) || 60000; 

export async function POST(req: Request) {
  try {
    // 1. Rate Limiting Check
    const ip = req.headers.get('x-forwarded-for') ?? 'anonymous';
    const now = Date.now();
    const userLimit = rateLimitMap.get(ip) || { count: 0, lastReset: now };

    if (now - userLimit.lastReset > RATE_LIMIT_WINDOW_MS) {
      userLimit.count = 0;
      userLimit.lastReset = now;
    }

    if (userLimit.count >= RATE_LIMIT_MAX) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    userLimit.count += 1;
    rateLimitMap.set(ip, userLimit);

    // 2. Process Request
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'A valid prompt is required.' },
        { status: 400 }
      );
    }

    const orchestrator = new OrchestratorService();
    const result = await orchestrator.generateSelfConsistentResponse(prompt);

    return NextResponse.json(result);
  } catch (error: any) {
    // Extract a helpful error message if possible
    let errorMessage = 'An unexpected error occurred during generation.';
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
