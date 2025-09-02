import request from "supertest";
import app from "../../../app";

jest.mock("../../../shared/services/prismaService", () => {
  const prismaMock = {
    user: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    company: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    transaction: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    table: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    product: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    productCategory: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    productExtraGroup: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    productExtraOption: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    productOnExtraGroup: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    rawMaterial: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    recipe: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    refreshToken: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    companyUser: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      deleteMany: jest.fn(),
    },
    $transaction: jest.fn(),
  };
  (prismaMock.$transaction as jest.Mock).mockImplementation(async (callback) => await callback(prismaMock));
  return { prisma: prismaMock };
});

import { prisma } from "../../../shared/services/prismaService";

jest.mock("../../../shared/middlewares/authMiddleware", () => ({
  authenticate:
    (...roles: any[]) =>
    (req: any, res: any, next: any) => {
      req.user = {
        userId: "user-123",
        company: {
          companyId: "company-123",
          role: "OWNER",
        },
      };
      next();
    },
}));



import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

jest.mock("bcryptjs");
jest.mock("jsonwebtoken");

describe("Auth API", () => {
  let companyId: string;

  beforeEach(async () => {
    companyId = `company-${Date.now()}-${Math.random().toString(36).substring(7)}`;
    (prisma.company.create as jest.Mock).mockResolvedValue({
      id: companyId,
      name: "Test Company",
    });
  });

  afterEach(async () => {
    jest.clearAllMocks();
  });

  describe("POST /api/auth/register", () => {
    it("should register a new user and company", async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.company.create as jest.Mock).mockResolvedValue({
        id: companyId,
        name: "Test Company",
      });
      (prisma.user.create as jest.Mock).mockResolvedValue({
        id: "user-123",
        email: "test@example.com",
      });

      const response = await request(app).post("/api/auth/register").send({
        companyName: "Test Company",
        email: "test@example.com",
        password: "password123",
        name: "Test User",
      });

      expect(response.status).toBe(201);
      expect(response.body.message).toBe("Berhasil mendaftarkan user baru");
    });

    it("should return 409 if user already exists", async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: "user-123",
        email: "test@example.com",
      });

      const response = await request(app).post("/api/auth/register").send({
        companyName: "Test Company",
        email: "test@example.com",
        password: "password123",
        name: "Test User",
      });

      expect(response.status).toBe(409);
      expect(response.body.message).toBe("Email sudah di gunakan");
    });
  });

  describe("POST /api/auth/login", () => {
    it("should login a user and return tokens", async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: "user-123",
        email: "test@example.com",
        password: "hashedpassword",
        CompanyUsers: [{ company: { id: companyId, name: 'Test Company', isPro: false }, role: "OWNER" }],
      });
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      (jwt.sign as jest.Mock).mockReturnValue("sometoken");

      const response = await request(app).post("/api/auth/login").send({
        email: "test@example.com",
        password: "password123",
      });

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty("accessToken");
      expect(response.body.data).toHaveProperty("refreshToken");
    });

    it("should return 404 for invalid credentials", async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      const response = await request(app).post("/api/auth/login").send({
        email: "test@example.com",
        password: "password123",
      });

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("user tidak ditemukan");
    });
  });

  describe("POST /api/auth/refresh-token", () => {
    it("should refresh the access token", async () => {
      (jwt.verify as jest.Mock).mockReturnValue({ id: "user-123" });
      (prisma.refreshToken.findUnique as jest.Mock).mockResolvedValue({
        id: 'token-123',
        token: 'validrefreshtoken',
        userId: 'user-123',
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
        user: {
            id: "user-123",
            email: "test@example.com",
            CompanyUsers: [{ company: { id: companyId, name: 'Test Company', isPro: false }, role: "OWNER" }],
        }
      });
      (jwt.sign as jest.Mock).mockReturnValue("newaccesstoken");

      const response = await request(app)
        .post("/api/auth/refresh-token")
        .send({ refreshToken: "validrefreshtoken" });

      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty("newAccessToken");
      expect(response.body.data.newAccessToken).toBe("newaccesstoken");
    });

    it("should return 401 for invalid refresh token", async () => {
        (prisma.refreshToken.findUnique as jest.Mock).mockResolvedValue(null);

      const response = await request(app)
        .post("/api/auth/refresh-token")
        .send({ refreshToken: "invalidrefreshtoken" });

      expect(response.status).toBe(401);
      expect(response.body.message).toBe("Refresh token tidak ditemukan");
    });
  });

  describe("GET /api/auth/me", () => {
    it("should return the current user", async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue({
        id: "user-123",
        email: "test@example.com",
        name: "Test User",
        CompanyUsers: [{ company: { id: companyId, name: 'Test Company', isPro: false }, role: "OWNER" }],
      });

      const response = await request(app).get("/api/auth/me").set('Authorization', 'Bearer validtoken');

      expect(response.status).toBe(200);
      expect(response.body.data.email).toBe("test@example.com");
    });
  });
});