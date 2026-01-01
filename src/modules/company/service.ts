import { metaPrisma } from "../../shared";

export const getCompanyById = (companyId: string) => {
  return metaPrisma.company.findUnique({
    where: { id: companyId },
  });
};
