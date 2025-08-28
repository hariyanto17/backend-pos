import { Prisma, PrismaClient } from "../../generated/prisma";

const prismaClient = new PrismaClient();

type prismaParmas = {
  args: Prisma.Args<
    any,
    "findMany" | "findFirst" | "findUnique" | "delete" | "deleteMany"
  >;
  query: any;
};

const checkModelHasDeletedAtOnFind = ({ args, query }: prismaParmas) => {
  const modelHasDeletedAt = "deletedAt" in args.where;
  if (modelHasDeletedAt) {
    args.where = { ...args.where, deletedAt: null };
  }
  return query(args);
};

const checkModelHasDeletedAtOnDelete = ({ args, query }: prismaParmas) => {
  const modelHasDeletedAt = "deletedAt" in args.where;
  if (modelHasDeletedAt) {
    return query({
      ...args,
      data: { deletedAt: new Date() },
    });
  }
  return query(args);
};

export const prisma = prismaClient.$extends({
  query: {
    $allModels: {
      async findMany(params: prismaParmas) {
        return checkModelHasDeletedAtOnFind(params);
      },
      async findFirst(params: prismaParmas) {
        return checkModelHasDeletedAtOnFind(params);
      },
      async findUnique(params: prismaParmas) {
        return checkModelHasDeletedAtOnFind(params);
      },
      async delete(params: prismaParmas) {
        return checkModelHasDeletedAtOnDelete(params);
      },
      async deleteMany(params: prismaParmas) {
        return checkModelHasDeletedAtOnDelete(params);
      },
    },
  },
});
