import request from "supertest";
import app from "../../../app";
import { prisma } from "../../../shared/services/prismaService";
import { Prisma } from "../../../generated/prisma";

jest.mock("../../../shared/services/prismaService", () => {
  const prismaMock = {
    transaction: {
      create: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
    },
    product: {
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    transactionItem: {
      create: jest.fn(),
    },
    $transaction: jest.fn(),
  };
  (prismaMock.$transaction as jest.Mock).mockImplementation(
    async (callback) => await callback(prismaMock)
  );
  return { prisma: prismaMock };
});

jest.mock("@prisma/client", () => ({
  ...jest.requireActual("@prisma/client"),
  Prisma: {
    ...jest.requireActual("@prisma/client").Prisma,
    Decimal: jest.fn((value) => {
      const numValue = parseFloat(value);
      return {
        _value: numValue,
        times: jest.fn(
          (multiplier) =>
            new (jest.requireActual("@prisma/client").Prisma.Decimal)(
              numValue * parseFloat(multiplier)
            )
        ),
        plus: jest.fn(
          (addend) =>
            new (jest.requireActual("@prisma/client").Prisma.Decimal)(
              numValue + parseFloat(addend)
            )
        ),
        toNumber: jest.fn(() => numValue),
        lessThan: jest.fn((other) => numValue < parseFloat(other)),
      };
    }),
  },
}));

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

describe("Transactions API", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("POST /api/transactions", () => {
    it("should create a new transaction", async () => {
      const newTransaction = {
        products: [{ productId: "prod-1", quantity: 1 }],
        paymentMethodType: "CASH",
      };
      (prisma.product.findUnique as jest.Mock).mockResolvedValue({
        id: "prod-1",
        price: new Prisma.Decimal(1000),
        stock: new Prisma.Decimal(100),
        productExtraGroups: [],
      });
      (prisma.transaction.create as jest.Mock).mockResolvedValue({
        id: "trans-1",
      });
      (prisma.transactionItem.create as jest.Mock).mockResolvedValue({});
      (prisma.transaction.update as jest.Mock).mockResolvedValue({
        id: "trans-1",
        ...newTransaction,
      });

      const response = await request(app)
        .post("/api/transactions")
        .send(newTransaction);

      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty("id");
    });
  });

  describe("POST /api/transactions/items", () => {
    it("should add items to an existing transaction", async () => {
      const transactionId = "trans-1";
      const products = [{ productId: "prod-2", quantity: 2 }];
      (prisma.transaction.findUnique as jest.Mock).mockResolvedValue({
        id: transactionId,
        paymentMethodType: "ON_HOLD",
        totalAmount: new Prisma.Decimal(5000),
      });
      (prisma.product.findUnique as jest.Mock).mockResolvedValue({
        id: "prod-2",
        price: new Prisma.Decimal(2000),
        stock: new Prisma.Decimal(100),
        productExtraGroups: [],
      });
      (prisma.transactionItem.create as jest.Mock).mockResolvedValue({});
      (prisma.transaction.update as jest.Mock).mockResolvedValue({
        id: transactionId,
        items: [{}, {}],
      });

      const response = await request(app)
        .post("/api/transactions/items")
        .send({ transactionId, products });

      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty("id");
    });
  });

  describe("GET /api/transactions", () => {
    it("should return all transactions", async () => {
      (prisma.transaction.findMany as jest.Mock).mockResolvedValue([
        { id: "trans-1" },
        { id: "trans-2" },
      ]);

      const response = await request(app).get("/api/transactions");

      expect(response.status).toBe(200);
      expect(response.body.data.length).toBe(2);
    });
  });

  describe("GET /api/transactions/:id", () => {
    it("should return a single transaction by ID", async () => {
      const transactionId = "trans-1";
      (prisma.transaction.findUnique as jest.Mock).mockResolvedValue({
        id: transactionId,
      });

      const response = await request(app).get(
        `/api/transactions/${transactionId}`
      );

      expect(response.status).toBe(200);
      expect(response.body.data.id).toBe(transactionId);
    });

    it("should return 404 if transaction not found", async () => {
      (prisma.transaction.findUnique as jest.Mock).mockResolvedValue(null);
      const response = await request(app).get(
        "/api/transactions/non-existent-id"
      );
      expect(response.status).toBe(404);
    });
  });
});
