
import request from "supertest";
import app from "../../../app";

jest.mock("../../../shared/services/prismaService", () => ({
  prisma: {
    productCategory: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      findFirst: jest.fn(),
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

describe("Categories API", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("GET /api/categories", () => {
    it("should return all categories for the company", async () => {
      (prisma.productCategory.findMany as jest.Mock).mockResolvedValue([
        { id: "cat-1", name: "Category 1" },
        { id: "cat-2", name: "Category 2" },
      ]);

      const response = await request(app).get("/api/categories");

      expect(response.status).toBe(200);
      expect(response.body.data).toBeInstanceOf(Array);
      expect(response.body.data.length).toBe(2);
    });
  });

  describe("POST /api/categories", () => {
    it("should create a new category", async () => {
      const newCategory = { name: "New Category" };
      (prisma.productCategory.create as jest.Mock).mockResolvedValue({
        id: "cat-3",
        ...newCategory,
      });

      const response = await request(app)
        .post("/api/categories")
        .send(newCategory);

      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty("id");
      expect(response.body.data.name).toBe(newCategory.name);
    });

    it("should return a validation error for missing name", async () => {
      const newCategory = {};

      const response = await request(app)
        .post("/api/categories")
        .send(newCategory);

      expect(response.status).toBe(400);
    });
  });

  describe("GET /api/categories/:categoryId", () => {
    it("should return a single category", async () => {
      const category = { id: "cat-1", name: "Test Category" };
      (prisma.productCategory.findFirst as jest.Mock).mockResolvedValue(category);

      const response = await request(app).get(
        `/api/categories/${category.id}`
      );

      expect(response.status).toBe(200);
      expect(response.body.data.name).toBe(category.name);
    });

    it("should return 404 if category not found", async () => {
      (prisma.productCategory.findFirst as jest.Mock).mockResolvedValue(null);
      const response = await request(app).get("/api/categories/non-existent-id");

      expect(response.status).toBe(404);
    });
  });

  describe("PATCH /api/categories/:categoryId", () => {
    it("should update a category", async () => {
      const category = { id: "cat-1", name: "Old Name" };
      const updatedData = { name: "New Name" };
      (prisma.productCategory.update as jest.Mock).mockResolvedValue({
        ...category,
        ...updatedData,
      });

      const response = await request(app)
        .patch(`/api/categories/${category.id}`)
        .send(updatedData);

      expect(response.status).toBe(200);
      expect(response.body.data.name).toBe(updatedData.name);
    });
  });

  describe("DELETE /api/categories/:categoryId", () => {
    it("should delete a category", async () => {
      const category = { id: "cat-1", name: "To Be Deleted" };
      (prisma.productCategory.update as jest.Mock).mockResolvedValue({
        ...category,
        deletedAt: new Date(),
      });

      const response = await request(app).delete(
        `/api/categories/${category.id}`
      );

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty("deletedAt");
    });
  });
});
