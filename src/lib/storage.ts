import type { StoredAnalysisItem } from "@/types/analysis";

const STORAGE_KEY = "scamsathi_local_history_v1";

/**
 * Opt-in local-only storage manager.
 * No data is ever sent to a server database or third-party cloud.
 */
export function getLocalHistory(): StoredAnalysisItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is StoredAnalysisItem =>
      item && typeof item === "object" &&
      ["id", "createdAt", "case_type", "headline", "summary"].every(key => typeof item[key] === "string") &&
      ["en", "hi"].includes(item.user_language) &&
      ["HIGH_CONCERN", "NEEDS_REVIEW", "INSUFFICIENT_EVIDENCE"].includes(item.concern) &&
      Number.isFinite(Date.parse(item.createdAt)) && typeof item.moneySent === "boolean" &&
      Number.isInteger(item.signalsCount)
    ).slice(0, 20);
  } catch {
    return [];
  }
}

export function saveToLocalHistory(item: StoredAnalysisItem): boolean {
  if (typeof window === "undefined") return false;
  try {
    const history = getLocalHistory();
    // Keep max 20 items locally to prevent storage bloat
    const updated = [item, ...history.filter((h) => h.id !== item.id)].slice(0, 20);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return true;
  } catch {
    return false;
  }
}

export function deleteLocalHistoryItem(id: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const history = getLocalHistory();
    const updated = history.filter((h) => h.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return true;
  } catch {
    return false;
  }
}

export function clearAllLocalHistory(): boolean {
  if (typeof window === "undefined") return false;
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
