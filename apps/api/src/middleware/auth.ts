import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export type AuthUser = { id: string; email: string };

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
      rawBody?: Buffer;
    }
  }
}

export function signSession(user: AuthUser) {
  return jwt.sign(user, env.JWT_SECRET, { expiresIn: "7d", issuer: "instadm-api" });
}

function cookieToken(cookieHeader?: string) {
  return cookieHeader
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith("instadm_session="))
    ?.split("=")[1];
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.replace("Bearer ", "") ?? cookieToken(req.headers.cookie);
  if (!token) {
    res.status(401).json({ error: "Missing bearer token" });
    return;
  }
  try {
    req.user = jwt.verify(token, env.JWT_SECRET, { issuer: "instadm-api" }) as AuthUser;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired session" });
  }
}
