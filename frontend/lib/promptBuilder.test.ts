import { describe, expect, it } from "vitest";
import { buildLogoPrompt } from "./promptBuilder";
import { palettePresets } from "./presets";
import { type LogoBrief } from "./types";

const brief: LogoBrief = {
  companyName: "Acme",
  tagline: "Ship faster",
  industry: "Developer Tools",
  keywords: ["fast", "reliable", "simple"],
  logoType: "combination",
  style: "minimalist",
  palette: palettePresets[0],
  mustInclude: "rocket icon",
  avoid: "gradients",
};

describe("buildLogoPrompt", () => {
  it("builds a deterministic prompt with constraints", () => {
    const { prompt, negativeHints } = buildLogoPrompt(brief, { iterationHint: "more minimal" });
    expect(prompt).toContain("combination mark with icon and wordmark balanced for Acme");
    expect(prompt).toContain("rocket icon");
    expect(prompt).toContain("avoid gradients");
    expect(prompt).toContain(brief.palette.colors[0]);
    expect(negativeHints).toContain("no 3d");
  });

  it("excludes text when icon-only", () => {
    const iconBrief = { ...brief, logoType: "icon" as const };
    const { prompt } = buildLogoPrompt(iconBrief);
    expect(prompt.toLowerCase()).toContain("exclude any text");
  });
});
