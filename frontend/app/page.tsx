"use client";

import { useEffect, useMemo, useState } from "react";
import { LogoBriefForm, defaultBrief } from "@/components/LogoBriefForm";
import { ResultsGrid } from "@/components/ResultsGrid";
import { useHistoryStore } from "@/lib/history";
import { type GenerateOptions, type GenerationRecord, type LogoBrief } from "@/lib/types";

export default function HomePage() {
  const [brief, setBrief] = useState<LogoBrief>(defaultBrief);
  const [results, setResults] = useState<GenerationRecord | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { addRecord, readCurrentBrief } = useHistoryStore();

  const hasResults = useMemo(() => results && results.images.length > 0, [results]);

  const generate = async (data: LogoBrief, options?: GenerateOptions) => {
    setError(null);
    setIsLoading(true);
    setBrief(data);
    try {
      const response = await fetch("/api/logo/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief: data, options }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        if (response.status === 451) {
          throw new Error(body.reason ?? "Policy blocked.");
        }
        if (response.status === 429) {
          throw new Error("Rate limited. Please wait a moment.");
        }
        throw new Error(body.error ?? "Failed to generate logos");
      }

      const json = await response.json();
      const record: GenerationRecord = {
        ...json,
        brief: data,
        createdAt: Date.now(),
      };
      setResults(record);
      addRecord(record);
    } catch (err: any) {
      setError(err.message ?? "Unexpected error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleIterate = (hint: string) => {
    generate(brief, { iterationHint: hint, variation: "Alt direction" });
  };

  useEffect(() => {
    const stored = readCurrentBrief?.();
    if (stored) {
      setBrief((prev) => ({ ...prev, ...stored }));
    }
  }, [readCurrentBrief]);

  return (
    <main className="container-xl py-10">
      <header className="mb-8 space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">LogoForge</p>
        <h1 className="text-3xl font-bold text-slate-900">AI logo generator for founders</h1>
        <p className="max-w-2xl text-slate-600">
          Structured brief → strong prompts. Generate multiple logo directions with transparent PNGs, quick iterations, and
          download bundles. Outputs may resemble existing marks—run a trademark search before commercial use.
        </p>
        <div className="flex flex-wrap gap-3 text-sm text-slate-600">
          <span className="badge">Guided brief</span>
          <span className="badge">Prompt builder</span>
          <span className="badge">Local history</span>
          <span className="badge">Transparent PNG export</span>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <section className="card p-6">
          <div className="flex items-center justify-between pb-4">
            <h2 className="text-xl font-semibold">Logo brief</h2>
            <span className="text-sm text-slate-500">Server-side validation & policy guardrails</span>
          </div>
          <LogoBriefForm defaultValues={brief} onSubmit={(data) => generate(data)} isSubmitting={isLoading} />
          {error && <p className="pt-3 text-sm text-red-600">{error}</p>}
        </section>

        <section className="space-y-4">
          <div className="card p-6">
            <div className="flex items-center justify-between pb-4">
              <div>
                <h2 className="text-xl font-semibold">Results</h2>
                <p className="text-sm text-slate-500">Transparent PNGs, ready to export.</p>
              </div>
              {isLoading && <span className="text-sm text-blue-600">Generating...</span>}
            </div>

            {!hasResults && !isLoading && (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600">
                Submit a brief to see logo concepts. Default model: gpt-image-1, size 1024x1024.
              </div>
            )}

            {isLoading && (
              <div className="space-y-3">
                <div className="h-48 animate-pulse rounded-xl bg-slate-200" />
                <p className="text-sm text-slate-600">Building prompt and generating images...</p>
              </div>
            )}

            {hasResults && results && <ResultsGrid images={results.images} onIterate={handleIterate} />}
          </div>

          <div className="card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-800">Session history</p>
                <p className="text-xs text-slate-500">Stored locally in your browser.</p>
              </div>
              <a className="text-sm text-blue-600 hover:underline" href="/history">
                Open history
              </a>
            </div>
            {results && (
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <span className="badge">Last generation</span>
                <span>Prompt length: {results.promptUsed.length} chars</span>
                <span>Duration: {results.metrics.durationMs} ms</span>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
