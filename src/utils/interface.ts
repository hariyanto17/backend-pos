import { PrismaClient, Role } from "@prisma/client";
import { JwtPayload } from "jsonwebtoken";
import { GlobalRole } from "../prisma/meta";

declare global {
  namespace Express {
    interface Request {
      user: JWTPayload;
      prisma: PrismaClient;
      company?: {
        id: string;
        name: string;
        databaseUrl: string;
      };
    }
  }
}

export type ErrorCode =
  | "BAD_REQUEST"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "METHOD_NOT_ALLOWED"
  | "CONFLICT"
  | "INTERNAL_SERVER_ERROR"
  | "TOO_MANY_REQUESTS";

interface ErrorCodeDetails {
  code: ErrorCode;
  message: string;
  httpStatus: number;
}

export type ERROR_CODE_TYPE = Record<string, ErrorCodeDetails>;

export const ERROR_CODE: ERROR_CODE_TYPE = {
  BAD_REQUEST: {
    code: "BAD_REQUEST",
    message: "Bad Request",
    httpStatus: 400,
  },
  UNAUTHORIZED: {
    code: "UNAUTHORIZED",
    message: "Unauthorized",
    httpStatus: 401,
  },
  FORBIDDEN: {
    code: "FORBIDDEN",
    message: "Forbidden",
    httpStatus: 403,
  },
  NOT_FOUND: {
    code: "NOT_FOUND",
    message: "Not Found",
    httpStatus: 404,
  },
  METHOD_NOT_ALLOWED: {
    code: "METHOD_NOT_ALLOWED",
    message: "Method Not Allowed",
    httpStatus: 405,
  },
  CONFLICT: {
    code: "CONFLICT",
    message: "Conflict",
    httpStatus: 409,
  },
  INTERNAL_SERVER_ERROR: {
    code: "INTERNAL_SERVER_ERROR",
    message: "Internal Server Error",
    httpStatus: 500,
  },
  TOO_MANY_REQUESTS: {
    code: "TOO_MANY_REQUESTS",
    message: "Too Many Requests",
    httpStatus: 429,
  },
};

export type ApiStatus = "success" | "error";

interface ApiResposeSuccess<T, M> {
  status: "success";
  message: string;
  data: T;
  meta: M;
}

interface ApiResponseError {
  status: "error";
  code: ErrorCode;
  message: string;
}

export type ApiResponse<T, M> = ApiResposeSuccess<T, M> | ApiResponseError;

export interface BusinessJWTPayload extends JwtPayload {
  scope: "BUSINESS";
  sub: string;
  role: Role;
  companyId: string;
  outletId: string;
}

export interface globalJWTPayload extends JwtPayload {
  scope: "GLOBAL";
  userId: string;
  role: GlobalRole;
}

export type JWTPayload = BusinessJWTPayload | globalJWTPayload;

interface BusinessRefreshTokenPayload extends JwtPayload {
  scope: "BUSINESS";
  userId: string;
  companyId: string;
}

interface GlobalRefreshTokenPayload extends JwtPayload {
  scope: "GLOBAL";
  userId: string;
}

export type RefreshTokenPayload =
  | BusinessRefreshTokenPayload
  | GlobalRefreshTokenPayload;
