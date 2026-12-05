import type { HttpTelemetry } from "../../types/http.types";
import type { Request, Response, NextFunction } from "express";
import { isInitialized, getConfig } from "../../config/store";
import { performance } from "node:perf_hooks";

function reportError(debug: boolean): void {
  if (!debug) return;

  try {
    console.warn("[TraceBack] HTTP telemetry collection failed");
  } catch {
    // Diagnostic logging must not disrupt the application.
  }
}

export function httpMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  let debug = false;

  try {
    if (isInitialized()) {
      const obj = getConfig();
      debug = obj.debug;

      if (obj.enabled) {
        let recorded = false;

        const method = req.method;
        const path = req.path;
        const startTime = performance.now();
        const timestamp = new Date().toISOString();

        // Normally completed request
        res.once("finish", () => {
          try {
            if (recorded) return;

            recorded = true;

            const totalTime = performance.now() - startTime;

            const Httpobj: HttpTelemetry = {
              serviceName: obj.serviceName,
              method: method,
              path: path,
              statusCode: res.statusCode,
              durationMs: totalTime,
              timestamp: timestamp,
              outcome: "completed",
            };

            console.log(Httpobj);
          } catch {
            reportError(debug);
          }
        });

        // Aborted request
        res.once("close", () => {
          try {
            const aborted = !res.writableFinished;

            if (aborted && !recorded) {
              recorded = true;

              const totalTime = performance.now() - startTime;

              const Httpobj: HttpTelemetry = {
                serviceName: obj.serviceName,
                method: method,
                path: path,
                statusCode: null,
                durationMs: totalTime,
                timestamp: timestamp,
                outcome: "aborted",
              };

              console.log(Httpobj);
            }
          } catch {
            reportError(debug);
          }
        });
      }
    }
  } catch {
    reportError(debug);
  }

  next();
}