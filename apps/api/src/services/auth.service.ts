import bcrypt from "bcryptjs";
import { prisma } from "../config/prisma.js";
import { signSession } from "../middleware/auth.js";
import type { LoginInput, RegisterInput } from "@instadm/shared";
import { HttpError } from "../utils/http-error.js";

export async function register(input: RegisterInput) {
  const existing = await prisma.user.findUnique({ where: { email: input.email }, select: { id: true } });
  if (existing) throw new HttpError(409, "Email is already registered");
  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await prisma.user.create({
    data: { name: input.name, email: input.email, passwordHash },
    select: { id: true, email: true, name: true }
  });
  return { user, token: signSession({ id: user.id, email: user.email }) };
}

export async function login(input: LoginInput) {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    throw new HttpError(401, "Invalid email or password");
  }
  return {
    user: { id: user.id, email: user.email, name: user.name },
    token: signSession({ id: user.id, email: user.email })
  };
}
