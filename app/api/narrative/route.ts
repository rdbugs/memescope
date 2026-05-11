import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

interface NarrativeRequestBody {
  coinName?: string;
  description?: string;
  socialPosts?: string[];
  hashtags?: string[];
}

interface NarrativeAnalysis {
  narrativeType: string;
  hypeLevel: 'low' | 'medium' | 'high';
  viralityProbability: number;
  shortSummary: string;
}

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function validateBody(body: NarrativeRequestBody): string | null {
  if (!body.coinName?.trim()) return 'coinName is required';
  if (!body.description?.trim()) return 'description is required';
  if (!Array.isArray(body.socialPosts)) return 'socialPosts must be an array of strings';
  if (!Array.isArray(body.hashtags)) return 'hashtags must be an array of strings';
  return null;
}

export async function POST(req: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: 'OPENAI_API_KEY is not configured' }, { status: 500 });
  }

  const body = (await req.json()) as NarrativeRequestBody;
  const validationError = validateBody(body);

  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  const promptPayload = {
    coinName: body.coinName,
    description: body.description,
    socialPosts: body.socialPosts,
    hashtags: body.hashtags
  };

  const response = await openai.responses.create({
    model: 'gpt-4.1-mini',
    input: [
      {
        role: 'system',
        content:
          'You are a crypto narrative analyst. Return strict JSON only with keys: narrativeType, hypeLevel, viralityProbability, shortSummary. hypeLevel must be one of low|medium|high. viralityProbability must be a number from 0 to 100.'
      },
      {
        role: 'user',
        content: `Analyze the meme coin narrative:\n${JSON.stringify(promptPayload)}`
      }
    ],
    text: {
      format: {
        type: 'json_schema',
        name: 'meme_narrative_analysis',
        schema: {
          type: 'object',
          additionalProperties: false,
          properties: {
            narrativeType: { type: 'string' },
            hypeLevel: { type: 'string', enum: ['low', 'medium', 'high'] },
            viralityProbability: { type: 'number', minimum: 0, maximum: 100 },
            shortSummary: { type: 'string' }
          },
          required: ['narrativeType', 'hypeLevel', 'viralityProbability', 'shortSummary']
        },
        strict: true
      }
    }
  });

  const raw = response.output_text;
  const analysis = JSON.parse(raw) as NarrativeAnalysis;

  return NextResponse.json(analysis);
}
