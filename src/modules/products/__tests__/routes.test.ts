
import request from "supertest";
import app from "../../../app";

jest.mock("../../../shared/services/prismaService", () => {
  const prismaMock = {
    product: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      findFirst: jest.fn(),
    },
    recipe: {
      createMany: jest.fn(),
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

describe("Products API", () => {
  let categoryId = "cat-123";
  let rawMaterialId = "rm-123";

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("POST /api/products", () => {
    it("should create a new product with stock", async () => {
      const newProduct = {
        name: "New Product",
        price: 10000,
        stock: 10,
        categoryId,
      };
      (prisma.product.create as jest.Mock).mockResolvedValue({ id: "prod-1", ...newProduct });

      const response = await request(app)
        .post("/api/products")
        .send(newProduct);

      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty("id");
      expect(response.body.data.name).toBe(newProduct.name);
      expect(response.body.data.stock).toBe(newProduct.stock);
    });

    it("should create a new product with recipes", async () => {
      const newProduct = {
        name: "New Product with Recipes",
        price: 15000,
        recipes: [{ rawMaterialId, quantity: 10 }],
        categoryId,
      };
      (prisma.product.create as jest.Mock).mockResolvedValue({ id: "prod-2", name: newProduct.name, price: newProduct.price });
      (prisma.recipe.createMany as jest.Mock).mockResolvedValue({});

      const response = await request(app)
        .post("/api/products")
        .send(newProduct);

      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty("id");
      expect(response.body.data.name).toBe(newProduct.name);
    });
  });

  describe("GET /api/products", () => {
    it("should return all products", async () => {
      (prisma.product.findMany as jest.Mock).mockResolvedValue([
        { id: "prod-1", name: "Product 1" },
        { id: "prod-2", name: "Product 2" },
      ]);

      const response = await request(app).get("/api/products");

      expect(response.status).toBe(200);
      expect(response.body.data.length).toBe(2);
    });
  });

  describe("GET /api/products/:productId", () => {
    it("should return a single product", async () => {
      const product = { id: "prod-1", name: "Single Product" };
      (prisma.product.findFirst as jest.Mock).mockResolvedValue(product);

      const response = await request(app).get(`/api/products/${product.id}`);

      expect(response.status).toBe(200);
      expect(response.body.data.name).toBe(product.name);
    });

    it("should return 404 if product not found", async () => {
      (prisma.product.findFirst as jest.Mock).mockResolvedValue(null);
      const response = await request(app).get("/api/products/non-existent-id");
      expect(response.status).toBe(404);
    });
  });

  describe("PATCH /api/products/:productId", () => {
    it("should update a product", async () => {
      const product = { id: "prod-1", name: "Old Name" };
      const updatedData = { name: "New Name" };
      (prisma.product.update as jest.Mock).mockResolvedValue({ ...product, ...updatedData });

      const response = await request(app)
        .patch(`/api/products/${product.id}`)
        .send(updatedData);

      expect(response.status).toBe(200);
      expect(response.body.data.name).toBe(updatedData.name);
    });
  });

  describe("DELETE /api/products/:productId", () => {
    it("should delete a product", async () => {
      const product = { id: "prod-1", name: "To Be Deleted" };
      (prisma.product.update as jest.Mock).mockResolvedValue({ ...product, deletedAt: new Date() });

      const response = await request(app).delete(`/api/products/${product.id}`);

      expect(response.status).toBe(200);
      expect(response.body.data).toHaveProperty("deletedAt");
    });
  });
});
