import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";
import { onError } from "./middleware/error.ts";
import { noteRoutes } from "./routes/note.routes.ts";
import type { NoteService } from "./services/note.service.ts";

type Deps = { notes: NoteService; corsOrigin: string; log?: boolean };

// App dibuat dari dependensi (bukan import global) supaya bisa dites tanpa database.
export function createApp({ notes, corsOrigin, log = true }: Deps) {
  const app = new Hono();
  app.use("*", secureHeaders());
  app.use("*", cors({ origin: corsOrigin }));
  if (log) app.use("*", logger());
  app.onError(onError);

  return app.get("/health", (c) => c.json({ ok: true })).route("/notes", noteRoutes(notes));
}

// Tipe yang diimpor apps/web untuk klien RPC bertipe (hono/client).
export type AppType = ReturnType<typeof createApp>;
