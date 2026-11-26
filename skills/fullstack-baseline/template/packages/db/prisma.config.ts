import { config } from "dotenv";
import { defineConfig } from "prisma/config";

// .env tunggal ada di root monorepo.
config({ path: "../../.env", quiet: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: process.env.DATABASE_URL ?? "" },
});
