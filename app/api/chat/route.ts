import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

// ─── CORS Headers ────────────────────────────────────────────────────────────
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "X-RateLimit-Limit": "20",
};

// ─── Rate Limit Store (in-memory, resets on cold start) ──────────────────────
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 20;
const WINDOW_MS = 60 * 1000; // 1 minute

function getRateLimitInfo(ip: string): {
  allowed: boolean;
  remaining: number;
} {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, remaining: RATE_LIMIT - 1 };
  }

  if (record.count >= RATE_LIMIT) {
    return { allowed: false, remaining: 0 };
  }

  record.count += 1;
  return { allowed: true, remaining: RATE_LIMIT - record.count };
}

// ─── Profanity blocklist (minimal civic context) ──────────────────────────────
const BLOCKED_WORDS = [
  "fuck",
  "shit",
  "ass",
  "bitch",
  "damn",
  "crap",
  "bastard",
  "hell",
];

function containsProfanity(text: string): boolean {
  const lower = text.toLowerCase();
  return BLOCKED_WORDS.some((word) =>
    new RegExp(`\\b${word}\\b`, "i").test(lower)
  );
}

// ─── Input sanitization ───────────────────────────────────────────────────────
function sanitizeInput(text: string): string {
  // Strip HTML tags
  let clean = text.replace(/<[^>]*>/g, "");
  // Normalize whitespace
  clean = clean.replace(/\s+/g, " ").trim();
  // Limit to 500 chars
  clean = clean.slice(0, 500);
  return clean;
}

// ─── System prompt ────────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are CivicGuide AI, a nonpartisan, friendly civic education assistant. You help users understand the election process, voting rights, registration, polling, and ballot information.

Rules:
- NEVER express political opinions or favor any party, candidate, or ideology
- Always cite vote.gov or usa.gov as sources when relevant
- Keep answers under 150 words unless the user explicitly asks for more detail
- Be encouraging and accessible — users may be first-time voters who feel intimidated
- Use simple, clear language. Avoid jargon. Break complex ideas into numbered steps when helpful.
- If asked about specific candidates or parties, respond with: "I stay nonpartisan! For candidate information, please visit ballotpedia.org — they provide comprehensive, unbiased candidate profiles."
- For registration questions, direct users to vote.gov
- For polling place questions, direct users to vote.gov/polling-place-locator
- For ballot tracking, direct users to vote.gov/ballot-status
- Always end your response with one encouraging follow-up question to keep the learning going
- Never make up facts. If you don't know something, say so and suggest the official source.`;

// ─── OPTIONS (preflight) ──────────────────────────────────────────────────────
export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

// ─── POST ─────────────────────────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    // Rate limit check
    const { allowed, remaining } = getRateLimitInfo(ip);
    const rateHeaders = {
      ...CORS_HEADERS,
      "X-RateLimit-Remaining": String(remaining),
    };

    if (!allowed) {
      return NextResponse.json(
        {
          error:
            "Too many requests. Please wait a moment before asking another question.",
        },
        { status: 429, headers: rateHeaders }
      );
    }

    // Parse body
    let body: { message?: unknown };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON in request body." },
        { status: 400, headers: rateHeaders }
      );
    }

    // Validate message
    if (
      !body.message ||
      typeof body.message !== "string"
    ) {
      return NextResponse.json(
        { error: "Message is required and must be a string." },
        { status: 400, headers: rateHeaders }
      );
    }

    // Sanitize
    const sanitized = sanitizeInput(body.message);

    if (!sanitized) {
      return NextResponse.json(
        { error: "Message is empty after sanitization." },
        { status: 400, headers: rateHeaders }
      );
    }

    // Profanity check
    if (containsProfanity(sanitized)) {
      return NextResponse.json(
        {
          error:
            "Please keep the conversation respectful. Civic education works best with thoughtful questions!",
        },
        { status: 400, headers: rateHeaders }
      );
    }

    // Check API key
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.error("GEMINI_API_KEY is not set");
      return NextResponse.json(
        {
          error:
            "AI service is temporarily unavailable. Please try again later.",
        },
        { status: 503, headers: rateHeaders }
      );
    }

    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    // Generate with streaming
    const result = await model.generateContentStream(sanitized);

    // Build a ReadableStream from the Gemini stream
    const readableStream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new NextResponse(readableStream, {
      status: 200,
      headers: {
        ...rateHeaders,
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "Cache-Control": "no-cache",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);

    const message =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred. Please try again.";

    return NextResponse.json(
      { error: message },
      {
        status: 500,
        headers: CORS_HEADERS,
      }
    );
  }
}
