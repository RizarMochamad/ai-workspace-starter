import { defineConfig } from "tsup";

// Bundel hanya kode workspace (@app/*, berupa .ts) ke dalam dist. Dependensi pihak ketiga
// (pg, prisma, hono) tetap eksternal: membundel CommonJS seperti `pg` ke ESM membuat server crash.
// Akibatnya produksi butuh node_modules: deploy dengan `pnpm --filter @app/api deploy --prod <dir>`.
export default defineConfig({
  entry: ["src/server.ts"],
  format: ["esm"],
  platform: "node",
  target: "node24",
  clean: true,
  noExternal: [/^@app\//],
  external: [/^@prisma\//, "pg", /^hono/, /^@hono\//, "zod"],
});
