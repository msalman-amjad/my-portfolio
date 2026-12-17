import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { answerPortfolioQuestion } from "@/lib/portfolio-chat.server";

const questionSchema = z.object({ question: z.string().trim().min(1).max(500) });

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        return handleChat(request);
      },
    },
  },
});

async function handleChat(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Send a JSON question." }, { status: 415 });
  }

  const reader = request.body?.getReader();
  if (!reader) return Response.json({ error: "Enter a question." }, { status: 400 });

  let payload = "";
  let bytes = 0;
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 4096) {
        await reader.cancel();
        return Response.json({ error: "That question is too long." }, { status: 413 });
      }
      payload += decoder.decode(value, { stream: true });
    }
    payload += decoder.decode();
    const question = questionSchema.safeParse(JSON.parse(payload));
    if (!question.success) {
      return Response.json({ error: "Enter a question of up to 500 characters." }, { status: 400 });
    }
    const result = await answerPortfolioQuestion(question.data.question);
    return Response.json(result.body, { status: result.status });
  } catch {
    return Response.json({ error: "The question could not be processed." }, { status: 400 });
  } finally {
    reader.releaseLock();
  }
}
