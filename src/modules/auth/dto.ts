import { User, UserRole } from "../../generated/prisma";
import { JWTPayload } from "./interface";

type UserData = {
  CompanyUsers: {
    role: UserRole;
    company: {
      name: string;
      id: string;
      isPro: boolean;
    };
  }[];
} & User;

export const userDataDto = (user: UserData) => {
  const multiCompany = user.CompanyUsers.length > 1;
  let payload: JWTPayload = {
    multiCompany,
    userId: user.id,
    email: user.email,
    company: user.CompanyUsers.map((cu) => ({
      companyId: cu.company.id,
      role: cu.role,
      isPro: cu.company.isPro,
      companyName: cu.company.name,
    })),
  };
  if (!multiCompany) {
    payload = {
      ...payload,
      company: {
        companyId: user.CompanyUsers[0].company.id,
        role: user.CompanyUsers[0].role,
        isPro: user.CompanyUsers[0].company.isPro,
        companyName: user.CompanyUsers[0].company.name,
      },
    };
  }
  return payload;
};
