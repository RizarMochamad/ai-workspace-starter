import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { noteInputSchema } from "@app/shared";
import { createNoteController } from "../controllers/note.controller.ts";
import type { NoteService } from "../services/note.service.ts";

// Route = URL + validasi input. Method dibiarkan berantai agar tipe RPC terbaca di apps/web.
export function noteRoutes(service: NoteService) {
  const ctrl = createNoteController(service);
  return new Hono()
    .get("/", (c) => ctrl.list(c))
    .post("/", zValidator("json", noteInputSchema), (c) => ctrl.create(c, c.req.valid("json")))
    .delete("/:id", (c) => ctrl.remove(c, c.req.param("id")));
}
