export type LogoType = "icon" | "lettermark" | "wordmark" | "combination";
export type LogoStyle =
  | "minimalist"
  | "geometric"
  | "vintage"
  | "playful"
  | "luxury"
  | "tech"
  | "eco"
  | "bold"
  | "mascot";

type PresetPaletteName = "Ocean" | "Sunset" | "Mono" | "Forest" | "Candy";

export type Palette =
  | { type: "preset"; name: PresetPaletteName; colors: string[]; description: string }
  | { type: "custom"; colors: string[] };

export interface LogoBrief {
  companyName: string;
  tagline?: string;
  industry?: string;
  keywords: string[];
  logoType: LogoType;
  style: LogoStyle;
  palette: Palette;
  mustInclude?: string;
  avoid?: string;
}

export interface GenerateOptions {
  n?: number;
  size?: "1024x1024" | "512x512" | "256x256" | string;
  model?: string;
  quality?: "standard" | "high";
  iterationHint?: string;
  variation?: string;
}

export interface GeneratedImage {
  id: string;
  b64: string;
  mime: string;
}

export interface GenerationResponse {
  generationId: string;
  promptUsed: string;
  images: GeneratedImage[];
  metrics: { durationMs: number };
  requestId?: string | null;
}

export interface GenerationRecord extends GenerationResponse {
  brief: LogoBrief;
  createdAt: number;
}
