import { loginSchema, registerSchema } from "@instadm/shared";
import type { Response } from "express";
import { env } from "../config/env.js";
import { asyncHandler } from "../utils/async-handler.js";
import * as authService from "../services/auth.service.js";

function setSessionCookie(res: Response, token: string) {
  res.cookie("instadm_session", token, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: "/"
  });
}

export const register = asyncHandler(async (req, res) => {
  const input = registerSchema.parse(req.body);
  const result = await authService.register(input);
  setSessionCookie(res, result.token);
  res.status(201).json(result);
});

export const login = asyncHandler(async (req, res) => {
  const input = loginSchema.parse(req.body);
  const result = await authService.login(input);
  setSessionCookie(res, result.token);
  res.json(result);
});

export const me = asyncHandler(async (req, res) => {
  res.json({ user: req.user });
});
