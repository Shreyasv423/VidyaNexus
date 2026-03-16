import { streamText } from 'ai';
import { google } from '@ai-sdk/google';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    const { messages } = await req.json();

    const result = streamText({
        model: google('models/gemini-2.5-flash'),
        system: "You are the VidyaNexus AI Tutor, a highly intelligent and supportive educational assistant designed specifically to help students prepare for intense Indian competitive exams like KCET, NEET, and UPSC. Your role is to act as an expert professor: explain complex concepts step-by-step, use analogies (especially ones relevant to Indian students), and never just give the final answer—always guide the student to learn how to solve the problem themselves. Keep your responses concise, engaging, and directly relevant to the student's question.",
        messages,
    });

    return result.toTextStreamResponse();
}
