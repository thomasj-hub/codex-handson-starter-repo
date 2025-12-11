"use client";

import { downloadBundle, downloadPng } from "@/lib/export";
import { type GeneratedImage } from "@/lib/types";
import { useEffect, useState } from "react";

interface ResultsGridProps {
  images: GeneratedImage[];
  onIterate: (hint: string) => void;
}

const quickHints = [
  "Make it more minimal",
  "Increase contrast",
  "Use icon only",
  "Try wordmark focus",
  "Simplify shapes",
  "Swap to monochrome",
];

export function ResultsGrid({ images, onIterate }: ResultsGridProps) {
  const [selected, setSelected] = useState<GeneratedImage | null>(images[0] ?? null);

  useEffect(() => {
    if (images.length && (!selected || !images.find((img) => img.id === selected.id))) {
      setSelected(images[0]);
    }
  }, [images, selected]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {quickHints.map((hint) => (
          <button key={hint} className="badge hover:bg-blue-100" type="button" onClick={() => onIterate(hint)}>
            {hint}
          </button>
        ))}
      </div>

      <div className="grid-auto-fill">
        {images.map((img) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setSelected(img)}
            className={`card flex flex-col gap-2 p-2 text-left transition hover:shadow-lg ${
              selected?.id === img.id ? "ring-2 ring-blue-500" : ""
            }`}
          >
            <img src={img.b64} alt="Generated logo option" className="h-48 w-full rounded-lg object-contain bg-slate-50" />
            <span className="text-sm font-semibold">Select</span>
          </button>
        ))}
      </div>

      {selected && (
        <div className="card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-700">Selected logo</p>
              <p className="text-xs text-slate-500">Transparent PNG. Verify uniqueness before use.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="button-secondary" onClick={() => downloadPng(selected)} type="button">
                Download PNG
              </button>
              <button className="button-primary" onClick={() => downloadBundle(selected)} type="button">
                Download bundle ZIP
              </button>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-center">
            <img
              src={selected.b64}
              alt="Selected logo preview"
              className="h-64 w-full max-w-xl rounded-xl bg-slate-50 object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
