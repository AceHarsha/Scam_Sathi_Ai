import { StoredAnalysisItem } from "@/types/analysis";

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
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to read local history:", err);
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
  } catch (err) {
    console.error("Failed to save to local history:", err);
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
  } catch (err) {
    console.error("Failed to delete local history item:", err);
    return false;
  }
}

export function clearAllLocalHistory(): boolean {
  if (typeof window === "undefined") return false;
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (err) {
    console.error("Failed to clear local history:", err);
    return false;
  }
}
