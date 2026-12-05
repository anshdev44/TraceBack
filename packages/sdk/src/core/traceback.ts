import { TraceBackConfig } from "../types/config.types";
import { validateConfig } from "../config/validator";
import { resolveConfig } from "../config/resolver";
import { getConfig } from "../config/store";
import { isInitialized, setConfig } from "../config/store";
import { httpMiddleware } from "../types/instrumentation/http";
import type { RequestHandler } from "express";

export class TraceBack {
  static init(object: TraceBackConfig) {
    if (isInitialized()) {
      throw new Error("TraceBack is already initialized");
    }

    const resolved = resolveConfig(object);

    setConfig(resolved);
  }

  static middleware(): RequestHandler {
   return httpMiddleware
  }
}
