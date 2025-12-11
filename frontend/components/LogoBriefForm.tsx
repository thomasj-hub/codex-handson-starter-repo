"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type LogoBrief } from "@/lib/types";
import { logoBriefSchema } from "@/lib/validation";
import { PalettePicker } from "./PalettePicker";
import { palettePresets } from "@/lib/presets";
import { useEffect } from "react";

interface LogoBriefFormProps {
  defaultValues: LogoBrief;
  onSubmit: (brief: LogoBrief) => void;
  isSubmitting?: boolean;
}

export function LogoBriefForm({ defaultValues, onSubmit, isSubmitting }: LogoBriefFormProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<LogoBrief>({
    resolver: zodResolver(logoBriefSchema),
    defaultValues,
  });

  const keywords = watch("keywords");

  useEffect(() => {
    if (!keywords || keywords.length === 0) {
      setValue("keywords", defaultValues.keywords);
    }
  }, [keywords, defaultValues.keywords, setValue]);

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="form-group">
          <label htmlFor="companyName">Company name *</label>
          <input id="companyName" placeholder="Acme Labs" {...register("companyName")} />
          {errors.companyName && <p className="text-sm text-red-600">{errors.companyName.message}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="tagline">Tagline</label>
          <input id="tagline" placeholder="Ship faster" {...register("tagline")} />
          {errors.tagline && <p className="text-sm text-red-600">{errors.tagline.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="form-group">
          <label htmlFor="industry">Industry</label>
          <input id="industry" placeholder="Developer tools" {...register("industry")} />
          {errors.industry && <p className="text-sm text-red-600">{errors.industry.message}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="logoType">Logo type</label>
          <select id="logoType" {...register("logoType")}>
            <option value="icon">Icon only</option>
            <option value="lettermark">Lettermark</option>
            <option value="wordmark">Wordmark</option>
            <option value="combination">Combination</option>
          </select>
          {errors.logoType && <p className="text-sm text-red-600">{errors.logoType.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="form-group">
          <label htmlFor="style">Style</label>
          <select id="style" {...register("style")}>
            <option value="minimalist">Minimalist</option>
            <option value="geometric">Geometric</option>
            <option value="vintage">Vintage</option>
            <option value="playful">Playful</option>
            <option value="luxury">Luxury</option>
            <option value="tech">Tech</option>
            <option value="eco">Eco</option>
            <option value="bold">Bold</option>
            <option value="mascot">Mascot</option>
          </select>
          {errors.style && <p className="text-sm text-red-600">{errors.style.message}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="keywords">Keywords (comma separated)</label>
          <Controller
            control={control}
            name="keywords"
            render={({ field }) => (
              <input
                id="keywords"
                placeholder="fast, reliable, simple"
                value={field.value.join(", ")}
                onChange={(e) => {
                  const parts = e.target.value
                    .split(",")
                    .map((p) => p.trim())
                    .filter(Boolean);
                  field.onChange(parts);
                }}
              />
            )}
          />
          {errors.keywords && <p className="text-sm text-red-600">{errors.keywords.message}</p>}
        </div>
      </div>

      <Controller
        control={control}
        name="palette"
        render={({ field }) => <PalettePicker value={field.value} onChange={field.onChange} />}
      />
      {errors.palette && <p className="text-sm text-red-600">Invalid palette configuration</p>}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="form-group">
          <label htmlFor="mustInclude">Must include</label>
          <input id="mustInclude" placeholder="e.g. rocket icon" {...register("mustInclude")} />
          {errors.mustInclude && <p className="text-sm text-red-600">{errors.mustInclude.message}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="avoid">Avoid</label>
          <input id="avoid" placeholder="e.g. gradients, drop shadows" {...register("avoid")} />
          {errors.avoid && <p className="text-sm text-red-600">{errors.avoid.message}</p>}
        </div>
      </div>

      <div className="rounded-xl bg-blue-50 p-4 text-sm text-blue-900">
        <p className="font-semibold">Trademark notice</p>
        <p>Avoid using existing brand names or requesting copies. Outputs may resemble existing marks—do a trademark search before using commercially.</p>
      </div>

      <button type="submit" className="button-primary" disabled={isSubmitting}>
        {isSubmitting ? "Generating..." : "Generate logos"}
      </button>
    </form>
  );
}

export const defaultBrief: LogoBrief = {
  companyName: "Acme Labs",
  tagline: "Build boldly",
  industry: "Developer tools",
  keywords: ["fast", "reliable", "simple"],
  logoType: "combination",
  style: "minimalist",
  palette: palettePresets[0],
  mustInclude: "",
  avoid: "",
};
