import jwt from "jsonwebtoken";
import { UserRole } from "../generated/prisma";
import { envConfig } from "../config";

export function generateTestToken(overrides = {}) {
  const payload = {
    userId: "1",
    email: "test@example.com",
    company: { companyId: "1", role: UserRole.OWNER, isPro: true },
    ...overrides,
  };
  return jwt.sign(payload, envConfig.jwt.accessToken, { expiresIn: "1h" });
}

export function authRequest(request: any, overrides = {}) {
  const token = generateTestToken(overrides);
  return request.set("Authorization", `Bearer ${token}`);
}
