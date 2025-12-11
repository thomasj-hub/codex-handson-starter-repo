"use client";

import Link from "next/link";
import { useHistoryStore } from "@/lib/history";
import { useEffect } from "react";

export default function HistoryPage() {
  const { records, clearHistory, setCurrentBrief } = useHistoryStore();

  useEffect(() => {
    document.title = "LogoForge History";
  }, []);

  return (
    <main className="container-xl py-10 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">LogoForge</p>
          <h1 className="text-2xl font-bold">History</h1>
          <p className="text-sm text-slate-600">Saved locally in your browser. Re-open a brief to iterate again.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/" className="button-secondary">
            Back to generator
          </Link>
          <button className="button-secondary" onClick={clearHistory} type="button">
            Clear history
          </button>
        </div>
      </div>

      {records.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-600">
          No history yet. Generate a logo to see it here.
        </div>
      )}

      <div className="grid-auto-fill">
        {records.map((record) => (
          <div key={record.generationId} className="card space-y-3 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{record.brief.companyName}</p>
                <p className="text-xs text-slate-500">
                  {new Date(record.createdAt).toLocaleString()} · {record.images.length} concepts · {record.promptUsed.length} chars prompt
                </p>
              </div>
              <Link href="/" className="button-primary" onClick={() => setCurrentBrief(record)}>
                Re-open in builder
              </Link>
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-slate-600">
              <span className="badge">{record.brief.style}</span>
              <span className="badge">{record.brief.logoType}</span>
              <span className="badge">Keywords: {record.brief.keywords.join(", ")}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {record.images.map((img) => (
                <img key={img.id} src={img.b64} alt="History logo" className="h-32 w-full rounded-lg bg-slate-50 object-contain" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
