import { sampleVisits } from "../data/sample";
import type { Visit } from "../types";

const storageKey = "caritas-clinic.demo-visits";

function isVisit(value: unknown): value is Visit {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return [
    "id",
    "fileNo",
    "date",
    "complaint",
    "diagnosis",
    "treatment",
    "prescription",
    "attendedBy",
  ].every((key) => typeof record[key] === "string");
}

export function getVisits(): Visit[] {
  const stored = window.localStorage.getItem(storageKey);
  if (stored === null) return sampleVisits;

  const parsed: unknown = JSON.parse(stored);
  if (!Array.isArray(parsed) || !parsed.every(isVisit)) {
    throw new Error("The saved demo visit records are invalid.");
  }
  return parsed;
}

export function saveVisit(visit: Visit): Visit[] {
  const visits = [visit, ...getVisits()];
  window.localStorage.setItem(storageKey, JSON.stringify(visits));
  return visits;
}
