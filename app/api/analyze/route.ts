import { NextRequest, NextResponse } from "next/server";
import { verifyIdToken } from "@/lib/firebase/admin";
import { buildUserPrompt, SYSTEM_PROMPT } from "@/lib/prompts";
import {
  ANALYSIS_JSON_SCHEMA,
  getApiErrorMessage,
  getOpenAIClient,
  OPENAI_MODEL,
} from "@/lib/openai";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  analyzeRequestSchema,
  analysisResultSchema,
  MAX_IMAGE_BYTES,
} from "@/lib/validation";

function getClientIp(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  );
}

function estimateBase64Bytes(dataUri: string) {
  const base64 = dataUri.split(",")[1] ?? "";
  return Math.floor((base64.length * 3) / 4);
}

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
    }

    try {
      await verifyIdToken(token);
    } catch {
      return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
    }

    const ip = getClientIp(request);

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in an hour." },
        { status: 429 },
      );
    }

    const body = await request.json();
    const parsed = analyzeRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request" },
        { status: 400 },
      );
    }

    const payload = parsed.data;

    if (payload.type === "photo") {
      const size = estimateBase64Bytes(payload.image);
      if (size > MAX_IMAGE_BYTES) {
        return NextResponse.json(
          { error: "Image must be 4MB or smaller." },
          { status: 400 },
        );
      }
    }

    const openai = getOpenAIClient();
    const userPrompt = buildUserPrompt(
      payload.type,
      payload.type === "text" ? payload.description : undefined,
    );

    const userMessage =
      payload.type === "photo"
        ? {
            role: "user" as const,
            content: [
              { type: "text" as const, text: userPrompt },
              {
                type: "image_url" as const,
                image_url: { url: payload.image },
              },
            ],
          }
        : { role: "user" as const, content: userPrompt };

    const completion = await openai.chat.completions.create({
      model: OPENAI_MODEL,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, userMessage],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "first_impression_analysis",
          strict: true,
          schema: ANALYSIS_JSON_SCHEMA,
        },
      },
    });

    const raw = completion.choices[0]?.message?.content;

    if (!raw) {
      return NextResponse.json(
        { error: "No analysis returned. Please try again." },
        { status: 502 },
      );
    }

    const analysis = analysisResultSchema.safeParse(JSON.parse(raw));

    if (!analysis.success) {
      console.error("OpenAI response validation failed:", analysis.error);
      return NextResponse.json(
        { error: "Unexpected response format. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json(analysis.data);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: getApiErrorMessage(error) },
      { status: 500 },
    );
  }
}
