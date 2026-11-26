import type { Context } from "hono";
import type { NoteInput } from "@app/shared";
import type { NoteService } from "../services/note.service.ts";

// Controller = terjemahkan HTTP <-> service. Tanpa logika bisnis.
export function createNoteController(service: NoteService) {
  return {
    list: async (c: Context) => c.json(await service.list()),
    create: async (c: Context, input: NoteInput) => c.json(await service.create(input), 201),
    remove: async (c: Context, id: string) => {
      const removed = await service.remove(id);
      return removed ? c.body(null, 204) : c.json({ error: "Catatan tidak ditemukan" }, 404);
    },
  };
}
