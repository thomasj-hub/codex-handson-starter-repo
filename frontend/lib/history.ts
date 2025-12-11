import { useCallback, useEffect, useState } from "react";
import { type GenerationRecord } from "./types";

const STORAGE_KEY = "logoforge-history";
const CURRENT_BRIEF_KEY = "logoforge-current-brief";

function readHistory(): GenerationRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as GenerationRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeHistory(records: GenerationRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records.slice(0, 30)));
}

export function useHistoryStore() {
  const [records, setRecords] = useState<GenerationRecord[]>([]);

  useEffect(() => {
    setRecords(readHistory());
  }, []);

  const addRecord = useCallback((record: GenerationRecord) => {
    setRecords((prev) => {
      const next = [record, ...prev].slice(0, 30);
      writeHistory(next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setRecords([]);
    writeHistory([]);
  }, []);

  const setCurrentBrief = useCallback((record: GenerationRecord) => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(CURRENT_BRIEF_KEY, JSON.stringify(record.brief));
  }, []);

  const readCurrentBrief = useCallback(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = window.localStorage.getItem(CURRENT_BRIEF_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  return { records, addRecord, clearHistory, setCurrentBrief, readCurrentBrief };
}
