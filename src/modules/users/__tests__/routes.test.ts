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
import bcrypt from "bcryptjs";

jest.mock("../../../shared/middlewares/authMiddleware", () => ({
  authenticate:
    (...roles: any[]) =>
    (req: any, res: any, next: any) => {
      req.user = {
        userId: "user-id-owner",
        company: {
          companyId: "company-123",
          role: "OWNER",
        },
      };
      next();
    },
}));

jest.mock("bcryptjs");

describe("Users API", () => {
  let companyId: string;

  beforeEach(async () => {
    companyId = "company-123";
  });

  afterEach(async () => {
    jest.clearAllMocks();
  });

  describe("POST /api/users", () => {
    it("should register a new employee", async () => {
      (prisma.user.findFirst as jest.Mock).mockResolvedValue(null);
      (bcrypt.hash as jest.Mock).mockResolvedValue("hashedpassword");
      (prisma.user.create as jest.Mock).mockResolvedValue({
        id: "user-123",
        email: "employee@example.com",
        name: "Employee User",
      });
      (prisma.companyUser.create as jest.Mock).mockResolvedValue({});

      const response = await request(app).post("/api/users").send({
        email: "employee@example.com",
        password: "password123",
        name: "Employee User",
        role: "CASHIER",
      });

      expect(response.status).toBe(201);
      expect(response.body.message).toBe("Berhasil mendaftarkan karyawan baru");
    });

    it("should return 409 if employee already exists", async () => {
      (prisma.user.findFirst as jest.Mock).mockResolvedValue({
        id: "user-123",
        email: "employee@example.com",
      });
      (prisma.companyUser.findUnique as jest.Mock).mockResolvedValue({
        userId: "user-123",
        companyId: companyId,
        role: "CASHIER",
        deletedAt: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      })

      const response = await request(app).post("/api/users").send({
        email: "employee@example.com",
        password: "password123",
        name: "Employee User",
        role: "CASHIER",
      });

      expect(response.status).toBe(409);
      expect(response.body.message).toBe("Pengguna ini sudah terdaftar di perusahaan ini.");
    });
  });

  describe("GET /api/users", () => {
    it("should return a list of employees", async () => {
      (prisma.companyUser.findMany as jest.Mock).mockResolvedValue([
        { user: { id: "user-1", email: "emp1@example.com" } },
        { user: { id: "user-2", email: "emp2@example.com" } },
      ]);

      const response = await request(app).get("/api/users");

      expect(response.status).toBe(200);
      expect(response.body.data.length).toBe(2);
    });
  });

  describe("PATCH /api/users/:userId", () => {
    it("should update an employee's role", async () => {
      const userId = "user-123";
      (prisma.companyUser.update as jest.Mock).mockResolvedValue({
        userId: userId,
        role: "MANAGER",
      });

      const response = await request(app)
        .patch(`/api/users/${userId}`)
        .send({ role: "MANAGER" });

      expect(response.status).toBe(200);
      expect(response.body.data.role).toBe("MANAGER");
    });
  });

  describe("DELETE /api/users/:userId", () => {
    it("should delete an employee", async () => {
      const userId = "user-123";
      (prisma.companyUser.update as jest.Mock).mockResolvedValue({
        userId: userId,
        companyId: companyId,
        role: "CASHIER",
        deletedAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const response = await request(app).delete(`/api/users/${userId}`);

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty("deletedAt");
      expect(response.body.data.deletedAt).not.toBeNull();
    });
  });
});