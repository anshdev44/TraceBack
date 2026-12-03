//this fucntion checks the validity of the url 

import type { TraceBackConfig } from "../types/config.types";

export function validateConfig(object: TraceBackConfig): void {
  if (typeof object !== "object" || object === null || Array.isArray(object)) {
    throw new Error("Configuration must be a valid object");
  }

  if (
    typeof object.serviceName !== "string" ||
    object.serviceName.trim().length === 0
  ) {
    throw new Error("serviceName must be a non-empty string");
  }

  if (typeof object.apiKey !== "string" || object.apiKey.trim().length === 0) {
    throw new Error("apiKey must be a non-empty string");
  }

  if (
    typeof object.endpoint !== "string" ||
    object.endpoint.trim().length === 0
  ) {
    throw new Error("endpoint must be a non-empty string");
  }

  if (object.environment !== undefined &&
    (typeof object.environment !== "string" ||
      object.environment.trim().length === 0)
  ) {
    throw new Error("environment must be a non-empty string");
  }

  if (object.enabled !== undefined && typeof object.enabled !== "boolean") {
    throw new Error("enabled must be a boolean");
  }

  if (object.debug !== undefined && typeof object.debug !== "boolean") {
    throw new Error("debug must be a boolean");
  }


  let url: URL;

  try {
    url = new URL(object.endpoint);
  } catch {
    throw new Error("endpoint must be a valid URL");
  }

  // Only HTTP and HTTPS protocols are allowed
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("endpoint must use HTTP or HTTPS");
  }
}
