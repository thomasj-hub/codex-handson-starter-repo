import { z } from "zod";
import { type LogoStyle, type LogoType } from "./types";

export const paletteSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("preset"),
    name: z.string().min(2),
    colors: z.array(z.string().regex(/^#?[0-9a-fA-F]{6}$/)).min(2).max(6),
    description: z.string().optional(),
  }),
  z.object({
    type: z.literal("custom"),
    colors: z.array(z.string().regex(/^#?[0-9a-fA-F]{6}$/)).min(1).max(6),
  }),
]);

export const logoBriefSchema = z.object({
  companyName: z.string().min(2).max(80),
  tagline: z.string().max(120).optional().or(z.literal("")),
  industry: z.string().max(80).optional().or(z.literal("")),
  keywords: z.array(z.string().min(2).max(20)).min(1).max(7),
  logoType: z.enum(["icon", "lettermark", "wordmark", "combination"] as [LogoType, LogoType, LogoType, LogoType]),
  style: z.enum([
    "minimalist",
    "geometric",
    "vintage",
    "playful",
    "luxury",
    "tech",
    "eco",
    "bold",
    "mascot",
  ] as [LogoStyle, LogoStyle, LogoStyle, LogoStyle, LogoStyle, LogoStyle, LogoStyle, LogoStyle, LogoStyle]),
  palette: paletteSchema,
  mustInclude: z.string().max(120).optional().or(z.literal("")),
  avoid: z.string().max(120).optional().or(z.literal("")),
});

export const generateOptionsSchema = z.object({
  n: z.number().int().min(1).max(8).default(4),
  size: z.string().default("1024x1024"),
  model: z.string().default("gpt-image-1"),
  quality: z.enum(["standard", "high"]).default("high"),
  iterationHint: z.string().max(120).optional().or(z.literal("")),
  variation: z.string().max(120).optional().or(z.literal("")),
});

export const generateRequestSchema = z.object({
  brief: logoBriefSchema,
  options: generateOptionsSchema.optional(),
});

export type LogoBriefInput = z.infer<typeof logoBriefSchema>;
export type GenerateRequestInput = z.infer<typeof generateRequestSchema>;
