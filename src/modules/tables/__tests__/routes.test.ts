
import request from "supertest";
import app from "../../../app";

jest.mock("../../../shared/services/prismaService", () => ({
  prisma: {
    table: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
  },
}));

import { prisma } from "../../../shared/services/prismaService";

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

describe("Tables API", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("POST /api/tables", () => {
    it("should create a new table", async () => {
      const newTable = { number: "1" };
      (prisma.table.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.table.create as jest.Mock).mockResolvedValue({ id: "table-1", ...newTable });

      const response = await request(app).post("/api/tables").send(newTable);

      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty("id");
      expect(response.body.data.number).toBe(newTable.number);
    });
  });

  describe("GET /api/tables", () => {
    it("should return all tables", async () => {
      (prisma.table.findMany as jest.Mock).mockResolvedValue([
        { id: "table-1", number: "1" },
        { id: "table-2", number: "2" },
      ]);

      const response = await request(app).get("/api/tables");

      expect(response.status).toBe(200);
      expect(response.body.data.length).toBe(2);
    });
  });

  describe("GET /api/tables/:tableId", () => {
    it("should return a single table", async () => {
      const table = { id: "table-1", number: "1" };
      (prisma.table.findUnique as jest.Mock).mockResolvedValue(table);

      const response = await request(app).get(`/api/tables/${table.id}`);

      expect(response.status).toBe(200);
      expect(response.body.data.number).toBe(table.number);
    });

    it("should return 404 if table not found", async () => {
      (prisma.table.findUnique as jest.Mock).mockResolvedValue(null);
      const response = await request(app).get("/api/tables/non-existent-id");
      expect(response.status).toBe(404);
    });
  });

  describe("PATCH /api/tables/:tableId", () => {
    it("should update a table", async () => {
      const tableId = "table-1";
      const updatedData = { number: "2" };
      (prisma.table.findUnique as jest.Mock).mockResolvedValueOnce({ id: tableId, number: "1" });
      (prisma.table.findUnique as jest.Mock).mockResolvedValueOnce(null);
      (prisma.table.update as jest.Mock).mockResolvedValue({ id: tableId, ...updatedData });

      const response = await request(app)
        .patch(`/api/tables/${tableId}`)
        .send(updatedData);

      expect(response.status).toBe(200);
      expect(response.body.data.number).toBe(updatedData.number);
    });
  });

  describe("DELETE /api/tables/:tableId", () => {
    it("should delete a table", async () => {
      const tableId = "table-1";
      (prisma.table.update as jest.Mock).mockResolvedValue({ id: tableId, deletedAt: new Date() });

      const response = await request(app).delete(`/api/tables/${tableId}`);

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty("deletedAt");
    });
  });
});
