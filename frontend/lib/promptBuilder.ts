import { type LogoBrief, type LogoStyle, type LogoType } from "./types";

const stylePhrases: Record<LogoStyle, string> = {
  minimalist: "minimalist, flat, clean geometry",
  geometric: "geometric, vector-sharp, precise shapes",
  vintage: "vintage-inspired, subtle texture, heritage typography",
  playful: "playful, friendly curves, bright contrast",
  luxury: "luxury, refined details, premium typography",
  tech: "tech-forward, modern, crisp lines",
  eco: "eco-friendly, organic forms, earthy palette",
  bold: "bold, high-impact, strong contrast",
  mascot: "mascot-style character mark, expressive and simple",
};

const logoTypeDirectives: Record<LogoType, string> = {
  icon: "icon-only mark without any text",
  lettermark: "lettermark using company initials, no additional icons",
  wordmark: "wordmark focusing on typography, no icons",
  combination: "combination mark with icon and wordmark balanced",
};

const negativeHints = [
  "no 3d",
  "no shadows",
  "no gradients",
  "no photo",
  "no mockups",
  "no business card mockups",
  "avoid busy details",
];

export interface PromptBuildOptions {
  variation?: string;
  iterationHint?: string;
}

export function buildLogoPrompt(brief: LogoBrief, options: PromptBuildOptions = {}) {
  const paletteSection =
    brief.palette.type === "preset"
      ? `${brief.palette.name} palette (${brief.palette.colors.join(", ")})`
      : `custom palette ${brief.palette.colors.join(", ")}`;

  const keywords = brief.keywords.map((k) => k.trim()).filter(Boolean);
  const keywordSection = keywords.length ? `keywords: ${keywords.join(", ")}.` : "";

  const constraints: string[] = [];
  if (brief.mustInclude) constraints.push(`must include ${brief.mustInclude}`);
  if (brief.avoid) constraints.push(`avoid ${brief.avoid}`);

  const typeDirective = logoTypeDirectives[brief.logoType];

  const iterationSection = options.iterationHint ? `Refinement: ${options.iterationHint}.` : "";
  const variationSection = options.variation ? `Variation: ${options.variation}.` : "";

  const promptSections = [
    `Design a ${brief.style} ${typeDirective} for ${brief.companyName}.`,
    brief.tagline ? `Tagline: ${brief.tagline}.` : "",
    brief.industry ? `Industry: ${brief.industry}.` : "",
    keywordSection,
    `Style: ${stylePhrases[brief.style]}. ${brief.logoType === "icon" ? "Exclude any text." : "Clean typography."}`,
    `Color guidance: ${paletteSection}.`,
    constraints.join(" "),
    "Transparent background, centered composition, crisp vector feel, flat design, high contrast, balanced whitespace, export-ready PNG.",
    iterationSection,
    variationSection,
    `Avoid: ${negativeHints.join(", ")}.`,
  ].filter(Boolean);

  const prompt = promptSections.join(" ");
  return {
    prompt,
    negativeHints: negativeHints.join(", "),
    debug: { sections: promptSections },
  };
}
