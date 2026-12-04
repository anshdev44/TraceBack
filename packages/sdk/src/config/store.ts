import type { TraceBackConfig } from "../types/config.types";

let config: Readonly<Required<TraceBackConfig>> | null = null;

export function setConfig(object: Required<TraceBackConfig>): void {
  if (config !== null) {
    throw new Error("Configuration is already initialized");
  }

  config = Object.freeze({ ...object });
}

export function getConfig(): Readonly<Required<TraceBackConfig>> {
  if (config === null) {
    throw new Error("TraceBack is not initialized");
  }
  return config;
}

export function isInitialized(): boolean {
  return config !== null;
}