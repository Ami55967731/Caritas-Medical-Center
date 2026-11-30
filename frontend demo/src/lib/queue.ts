import { sampleQueue } from "../data/sample";
import type { QueueItem } from "../types";

const storageKey = "caritas-clinic.demo-queue";

function isQueueItem(value: unknown): value is QueueItem {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    typeof record.fileNo === "string" &&
    typeof record.name === "string" &&
    typeof record.level === "string" &&
    (record.status === "waiting" ||
      record.status === "in_consultation" ||
      record.status === "done")
  );
}

export function getQueue(): QueueItem[] {
  const stored = window.localStorage.getItem(storageKey);
  if (stored === null) return sampleQueue;

  const parsed: unknown = JSON.parse(stored);
  if (!Array.isArray(parsed) || !parsed.every(isQueueItem)) {
    throw new Error("The saved demo queue is invalid.");
  }
  return parsed;
}

export function updateQueueItem(
  id: string,
  status: QueueItem["status"],
): QueueItem[] {
  const queue = getQueue().map((item) =>
    item.id === id ? { ...item, status } : item,
  );
  window.localStorage.setItem(storageKey, JSON.stringify(queue));
  return queue;
}

export function markQueueItemSeen(fileNo: string): void {
  const queue = getQueue().map((item) =>
    item.fileNo === fileNo ? { ...item, status: "done" as const } : item,
  );
  window.localStorage.setItem(storageKey, JSON.stringify(queue));
}
