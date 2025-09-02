import request from "supertest";
import app from "../../../app";

jest.mock("../../../shared/services/prismaService", () => ({
  prisma: {
    productExtraOption: {
      create: jest.fn(),
      update: jest.fn(),
      findUnique: jest.fn(),
      findFirst: jest.fn(),
    },
    productExtraGroup: {
      findUnique: jest.fn(),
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

describe("ProductExtraOptions API", () => {
  let extraGroupId = "extra-group-123";

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("POST /api/options/extra-groups/products/:extraGroupId", () => {
    it("should create a new product extra option", async () => {
      const newExtraOption = {
        name: "New Extra Option",
        priceAdjustment: 1000,
      };
      (prisma.productExtraGroup.findUnique as jest.Mock).mockResolvedValue({ id: extraGroupId });
      (prisma.productExtraOption.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.productExtraOption.create as jest.Mock).mockResolvedValue({ id: "opt-1", ...newExtraOption });

      const response = await request(app)
        .post(`/api/options/extra-groups/products/${extraGroupId}`)
        .send(newExtraOption);

      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty("id");
      expect(response.body.data.name).toBe(newExtraOption.name);
    });
  });

  describe("PATCH /api/options/extra-groups/products/:optionId", () => {
    it("should update a product extra option", async () => {
      const optionId = "opt-1";
      const updatedData = { name: "New Name" };
      (prisma.productExtraOption.findFirst as jest.Mock)
        .mockResolvedValueOnce({ id: optionId, name: "Old Name", extraGroupId: extraGroupId }) // For the initial find
        .mockResolvedValueOnce(null); // For the check if a new name conflicts
      (prisma.productExtraOption.update as jest.Mock).mockResolvedValue({ id: optionId, ...updatedData });

      const response = await request(app)
        .patch(`/api/options/extra-groups/products/${optionId}`)
        .send(updatedData);

      expect(response.status).toBe(200);
      expect(response.body.data.name).toBe(updatedData.name);
    });
  });

  describe("DELETE /api/options/extra-groups/products/:optionId", () => {
    it("should delete a product extra option", async () => {
      const optionId = "opt-1";
      (prisma.productExtraOption.findFirst as jest.Mock).mockResolvedValue({ id: optionId });
      (prisma.productExtraOption.update as jest.Mock).mockResolvedValue({ id: optionId, deletedAt: new Date() });

      const response = await request(app).delete(
        `/api/options/extra-groups/products/${optionId}`
      );

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty("deletedAt");
    });
  });
});