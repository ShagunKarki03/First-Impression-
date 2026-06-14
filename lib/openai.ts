import OpenAI from "openai";

export const OPENAI_MODEL = "gpt-4o";

export const ANALYSIS_JSON_SCHEMA = {
  type: "object",
  properties: {
    summary: { type: "string" },
    insights: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            enum: [
              "vibe",
              "movieCharacter",
              "guessedCareer",
              "aesthetic",
              "mainCharacterEnergy",
              "celebrityLookalike",
              "firstDate",
              "wildcard",
            ],
          },
          title: { type: "string" },
          answer: { type: "string" },
          explanation: { type: "string" },
          icon: { type: "string" },
        },
        required: ["id", "title", "answer", "explanation", "icon"],
        additionalProperties: false,
      },
    },
  },
  required: ["summary", "insights"],
  additionalProperties: false,
} as const;

export function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured");
  }

  return new OpenAI({ apiKey });
}

export function getApiErrorMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return "Something went wrong. Please try again.";
  }

  const message = error.message.toLowerCase();

  if (message.includes("openai_api_key is not configured")) {
    return "Server is missing OpenAI API key configuration.";
  }

  if (
    message.includes("insufficient_quota") ||
    message.includes("quota") ||
    message.includes("429")
  ) {
    return "OpenAI quota exceeded. Check your billing at platform.openai.com/account/billing.";
  }

  if (
    message.includes("invalid api key") ||
    message.includes("incorrect api key") ||
    message.includes("authentication")
  ) {
    return "Invalid OpenAI API key. Check your OPENAI_API_KEY in .env.local.";
  }

  if (message.includes("content_policy") || message.includes("content policy")) {
    return "That input could not be analyzed. Please try a different photo or description.";
  }

  return "Something went wrong. Please try again.";
}
