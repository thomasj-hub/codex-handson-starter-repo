import { NextResponse } from "next/server";
import crypto from "crypto";
import { v4 as uuid } from "uuid";
import { buildLogoPrompt } from "@/lib/promptBuilder";
import { getOpenAIClient } from "@/lib/openaiClient";
import { rateLimit } from "@/lib/rateLimit";
import { validatePolicy } from "@/lib/policy";
import { generateRequestSchema } from "@/lib/validation";
import { type GeneratedImage } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const started = Date.now();
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const rate = rateLimit(ip);
  if (!rate.ok) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch (err) {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = generateRequestSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "validation_error", details: parsed.error.flatten() }, { status: 400 });
  }

  const { brief, options } = parsed.data;
  const policy = validatePolicy(brief);
  if (!policy.ok) {
    return NextResponse.json({ error: "policy_blocked", reason: policy.reason }, { status: 451 });
  }

  const { prompt } = buildLogoPrompt(brief, {
    iterationHint: options?.iterationHint ?? "",
    variation: options?.variation ?? "",
  });

  const client = getOpenAIClient();

  try {
    const briefHash = crypto.createHash("sha256").update(JSON.stringify(brief)).digest("hex").slice(0, 12);
    const logContext = {
      briefHash,
      model: options?.model ?? "gpt-image-1",
      n: options?.n ?? 4,
      size: options?.size ?? "1024x1024",
    };

    const response = await client.images.generate({
      model: options?.model ?? "gpt-image-1",
      prompt,
      n: options?.n ?? 4,
      size: options?.size ?? "1024x1024",
      quality: options?.quality ?? "high",
      response_format: "b64_json",
    });

    const images: GeneratedImage[] = response.data.map((item) => ({
      id: uuid(),
      b64: `data:image/png;base64,${item.b64_json}`,
      mime: "image/png",
    }));

    const generationId = crypto.randomUUID();
    const durationMs = Date.now() - started;

    console.info("logo.generate.success", { ...logContext, durationMs });

    return NextResponse.json({
      generationId,
      promptUsed: prompt,
      images,
      metrics: { durationMs },
      requestId: response.id,
    });
  } catch (error: any) {
    console.error("logo.generate.error", { message: error?.message, status: error?.status });
    if (error?.status === 429) {
      return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    }
    return NextResponse.json({ error: "internal_error" }, { status: 500 });
  }
}
