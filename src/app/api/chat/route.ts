import { getChatbotSystemPrompt } from "@/lib/chatbotKnowledge";
import { siteInfo } from "@/data/siteData";

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_GROQ_MODELS = [
  "openai/gpt-oss-20b",
  "openai/gpt-oss-120b",
  "qwen/qwen3.8-27b",
];

function sanitizeMessages(raw: unknown): IncomingMessage[] {
  if (!Array.isArray(raw)) return [];
  const clean: IncomingMessage[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if (
      (role === "user" || role === "assistant") &&
      typeof content === "string"
    ) {
      const trimmed = content.trim().slice(0, 600);
      if (trimmed) {
        clean.push({ role, content: trimmed });
      }
    }
  }
  return clean.slice(-10);
}

export async function POST(request: Request) {
  let body: { messages?: unknown };
  try {
    body = (await request.json()) as { messages?: unknown };
  } catch {
    return Response.json({ error: "Invalid request JSON." }, { status: 400 });
  }

  const messages = sanitizeMessages(body.messages);
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return Response.json(
      { error: "Please enter a valid message." },
      { status: 400 }
    );
  }

  const apiKey = process.env.GROQ_API_KEY?.trim();
  if (!apiKey) {
    return Response.json({
      reply: `Our live AI desk is being finalized! Meanwhile, call ${siteInfo.phoneDisplay} or tap WhatsApp below for 24/7 Hyderabad cab fares, RGIA airport pickups, and temple tour quotes.`,
      configured: false,
    });
  }

  const preferredModel = process.env.GROQ_MODEL?.trim();
  const candidateModels = preferredModel
    ? [
        preferredModel,
        ...DEFAULT_GROQ_MODELS.filter((m) => m !== preferredModel),
      ]
    : DEFAULT_GROQ_MODELS;

  const systemPrompt = getChatbotSystemPrompt();

  for (const model of candidateModels) {
    try {
      const res = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            temperature: 0.35,
            max_tokens: 800,
            ...(model.startsWith("openai/gpt-oss")
              ? { reasoning_effort: "low" }
              : {}),
            messages: [
              { role: "system", content: systemPrompt },
              ...messages,
            ],
          }),
          signal: AbortSignal.timeout(12000),
        }
      );

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          return Response.json(
            {
              error: `AI authentication failed. Please call ${siteInfo.phoneDisplay} or message on WhatsApp for instant help.`,
            },
            { status: 502 }
          );
        }
        continue;
      }

      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const rawReply = data.choices?.[0]?.message?.content?.trim();
      const reply = rawReply
        ?.replace(/<think>[\s\S]*?<\/think>/gi, "")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .trim();
      if (reply) {
        return Response.json({ reply, model, configured: true });
      }
    } catch {
      continue;
    }
  }

  return Response.json(
    {
      error: `Unable to reach the assistant right now. Call ${siteInfo.phoneDisplay} or tap WhatsApp for immediate 24/7 dispatch support.`,
    },
    { status: 502 }
  );
}
