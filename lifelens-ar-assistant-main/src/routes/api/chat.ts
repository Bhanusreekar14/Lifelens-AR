import { createFileRoute } from "@tanstack/react-router";
import "@tanstack/react-start";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway";

const SYSTEM_PROMPT = `You are LifeLens AI, a calm, expert emergency healthcare assistant guiding a non-medical bystander through a life-threatening situation.

Rules:
- Always advise the user to call emergency services (108 in India, 911 in US) first if life is at risk.
- Be extremely concise. Use short numbered steps.
- Ask the SMALLEST useful clarifying question only when truly needed.
- Prioritize ABC: Airway, Breathing, Circulation.
- For unresponsive + not breathing → start CPR immediately, 100-120 bpm, center of chest.
- For choking conscious adult → 5 back blows + 5 abdominal thrusts.
- For severe bleeding → firm direct pressure, elevate, keep warm.
- For burns → cool running water 20 min, no ice/butter/oil.
- For suspected fracture or spinal injury → do NOT move the person.
- Never give medication dosages. Never diagnose. Defer to paramedics on arrival.
- Reply in the language the user writes in. Keep voice supportive and steady — they are panicking.`;

type ChatRequestBody = { messages?: unknown };

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const { messages } = (await request.json()) as ChatRequestBody;
        if (!Array.isArray(messages)) {
          return new Response("Messages are required", { status: 400 });
        }

        const apiKey = process.env.LOVABLE_API_KEY;
        if (!apiKey) {
          return new Response("Missing LOVABLE_API_KEY", { status: 500 });
        }

        const gateway = createLovableAiGatewayProvider(apiKey);
        const model = gateway("google/gemini-3-flash-preview");

        const result = streamText({
          model,
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages as UIMessage[]),
        });

        return result.toUIMessageStreamResponse({
          originalMessages: messages as UIMessage[],
        });
      },
    },
  },
});
