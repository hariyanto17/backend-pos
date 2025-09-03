import { Request, Response, NextFunction } from "express";

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  req.user = {
    userId: "user-id-owner",
    email: "user@mail.com",
    company: {
      companyId: "company-123",
      role: "OWNER",
      isPro: false,
    },
  };
  next();
};
