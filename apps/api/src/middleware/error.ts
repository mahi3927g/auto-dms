import type { NextFunction, Request, Response } from "express";
import { logger } from "../config/logger.js";
import { HttpError } from "../utils/http-error.js";

export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction) {
  logger.error(error);
  if (error instanceof HttpError) {
    res.status(error.status).json({ error: error.message });
    return;
  }
  const message = error instanceof Error ? error.message : "Unexpected server error";
  res.status(500).json({ error: message });
}
