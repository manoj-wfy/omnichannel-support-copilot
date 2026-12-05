import { NextResponse } from 'next/server';
import { generateSupportReply } from '@/features/copilot/services/aiService';

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const aiResult = await generateSupportReply(message);
    return NextResponse.json(aiResult);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}