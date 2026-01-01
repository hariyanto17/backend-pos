import "dotenv/config";
import { defineConfig, env } from "prisma/config";

const isMeta = process.env.SCHEMA === "meta";

export default defineConfig({
  schema: isMeta ? "prisma/meta.schema.prisma" : "prisma/schema.prisma",
  migrations: {
    path: isMeta ? "prisma/migrations-meta" : "prisma/migrations",
    seed: isMeta ? "tsx prisma/seed-meta.ts" : "tsx prisma/seed.ts",
  },
  datasource: {
    url: isMeta ? env("META_DATABASE_URL") : env("DATABASE_URL"),
  },
});
