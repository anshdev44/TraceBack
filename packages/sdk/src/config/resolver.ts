//this file will intialize the default values to the object
import type { TraceBackConfig } from "../types/config.types";
import { validateConfig } from "./validator";

export function resolveConfig(
  object: TraceBackConfig
): Required<TraceBackConfig> {

  validateConfig(object);

  return {
    ...object,
    enabled: object.enabled ?? true,
    debug: object.debug ?? false,
    environment: object.environment ?? "development"
  };
}
