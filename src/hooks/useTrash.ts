import { useState, useCallback, useEffect } from "react";
import { Fact } from "@/data/facts";
import { MixedContent } from "@/data/mixed-content";

export type TrashEntry = {
  uid: string;
  kind: "fact" | "mixed";
  data: Fact | MixedContent;
  trashedAt: number;
};

const STORAGE_KEY = "brainfeed-trash";

function loadTrash(): TrashEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTrash(entries: TrashEntry[]) {
  try {
    // Keep max 200 items
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, 200)));
  } catch {}
}

export function useTrash() {
  const [trash, setTrash] = useState<TrashEntry[]>(loadTrash);

  useEffect(() => {
    saveTrash(trash);
  }, [trash]);

  const addToTrash = useCallback((entry: Omit<TrashEntry, "trashedAt">) => {
    setTrash((prev) => [{ ...entry, trashedAt: Date.now() }, ...prev]);
  }, []);

  const restoreFromTrash = useCallback((uid: string) => {
    setTrash((prev) => prev.filter((e) => e.uid !== uid));
  }, []);

  const clearTrash = useCallback(() => {
    setTrash([]);
  }, []);

  return { trash, addToTrash, restoreFromTrash, clearTrash };
}
