import { serve } from "@hono/node-server";
import { loadApiEnv } from "@app/config";
import { createDb } from "@app/db";
import { createApp } from "./app.ts";
import { createPrismaNoteRepository } from "./services/note.repository.ts";
import { createNoteService } from "./services/note.service.ts";

const env = loadApiEnv();
const db = createDb(env.DATABASE_URL);
const app = createApp({
  notes: createNoteService(createPrismaNoteRepository(db)),
  corsOrigin: env.CORS_ORIGIN,
});

const server = serve({ fetch: app.fetch, port: env.API_PORT }, (info) => {
  console.log(`API jalan di http://localhost:${info.port}`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    server.close();
    void db.$disconnect().finally(() => process.exit(0));
  });
}
