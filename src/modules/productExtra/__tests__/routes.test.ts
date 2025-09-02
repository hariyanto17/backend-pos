import request from "supertest";
import app from "../../../app";

jest.mock("../../../shared/services/prismaService", () => {
  const prismaMock = {
    productExtraGroup: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    productExtraOption: {
      updateMany: jest.fn(),
    },
    product: {
      findUnique: jest.fn(),
    },
    productOnExtraGroup: {
      create: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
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
        userId: "user-id-owner",
        company: {
          companyId: "company-123",
          role: "OWNER",
        },
      };
      next();
    },
}));

describe("ProductExtra API", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("POST /api/extra-groups/products", () => {
    it("should create a new product extra group", async () => {
      const newExtraGroup = { name: "New Extra Group" };
      (prisma.productExtraGroup.create as jest.Mock).mockResolvedValue({ id: "eg-1", ...newExtraGroup });

      const response = await request(app)
        .post("/api/extra-groups/products")
        .send(newExtraGroup);

      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty("id");
      expect(response.body.data.name).toBe(newExtraGroup.name);
    });
  });

  describe("GET /api/extra-groups/products", () => {
    it("should return all product extra groups", async () => {
      (prisma.productExtraGroup.findMany as jest.Mock).mockResolvedValue([
        { id: "eg-1", name: "Extra Group 1" },
        { id: "eg-2", name: "Extra Group 2" },
      ]);

      const response = await request(app).get("/api/extra-groups/products");

      expect(response.status).toBe(200);
      expect(response.body.data.length).toBe(2);
    });
  });

  describe("PATCH /api/extra-groups/products/:extraGroupId", () => {
    it("should update a product extra group", async () => {
      const extraGroupId = "eg-1";
      const updatedData = { name: "New Name" };
      (prisma.productExtraGroup.findUnique as jest.Mock).mockResolvedValue({ id: extraGroupId, name: "Old Name" });
      (prisma.productExtraGroup.update as jest.Mock).mockResolvedValue({ id: extraGroupId, ...updatedData });

      const response = await request(app)
        .patch(`/api/extra-groups/products/${extraGroupId}`)
        .send(updatedData);

      expect(response.status).toBe(200);
      expect(response.body.data.name).toBe(updatedData.name);
    });
  });

  describe("DELETE /api/extra-groups/products/:extraGroupId", () => {
    it("should delete a product extra group", async () => {
      const extraGroupId = "eg-1";
      (prisma.productExtraGroup.findUnique as jest.Mock).mockResolvedValue({ id: extraGroupId });
      (prisma.productExtraOption.updateMany as jest.Mock).mockResolvedValue({});
      (prisma.productExtraGroup.update as jest.Mock).mockResolvedValue({ id: extraGroupId, deletedAt: new Date() });

      const response = await request(app).delete(
        `/api/extra-groups/products/${extraGroupId}`
      );

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty("deletedAt");
    });
  });

  describe("POST /api/extra-groups/products/:productId/link-extra-group", () => {
    it("should link an extra group to a product", async () => {
      const productId = "prod-1";
      const extraGroupId = "eg-1";
      (prisma.product.findUnique as jest.Mock).mockResolvedValue({ id: productId });
      (prisma.productExtraGroup.findUnique as jest.Mock).mockResolvedValue({ id: extraGroupId });
      (prisma.productOnExtraGroup.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.productOnExtraGroup.create as jest.Mock).mockResolvedValue({});

      const response = await request(app)
        .post(`/api/extra-groups/products/${productId}/link-extra-group`)
        .send({ extraGroupId });

      expect(response.status).toBe(200);
    });
  });

  describe("DELETE /api/extra-groups/products/:productId/unlink-extra-group/:extraGroupId", () => {
    it("should unlink an extra group from a product", async () => {
      const productId = "prod-1";
      const extraGroupId = "eg-1";
      (prisma.product.findUnique as jest.Mock).mockResolvedValue({ id: productId });
      (prisma.productExtraGroup.findUnique as jest.Mock).mockResolvedValue({ id: extraGroupId });
      (prisma.productOnExtraGroup.findUnique as jest.Mock).mockResolvedValue({ productId, extraGroupId });
      (prisma.productOnExtraGroup.update as jest.Mock).mockResolvedValue({});

      const response = await request(app).delete(
        `/api/extra-groups/products/${productId}/unlink-extra-group/${extraGroupId}`
      );

      expect(response.status).toBe(200);
    });
  });
});