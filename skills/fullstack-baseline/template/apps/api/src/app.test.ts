import { describe, expect, it } from "vitest";
import type { Note, NoteInput } from "@app/shared";
import { createApp } from "./app.ts";
import { createNoteService, type NoteRepository } from "./services/note.service.ts";

function memoryRepo(): NoteRepository {
  const notes: Note[] = [];
  return {
    list: async () => [...notes],
    create: async (input: NoteInput) => {
      const note = { ...input, id: String(notes.length + 1), createdAt: new Date().toISOString() };
      notes.push(note);
      return note;
    },
    remove: async (id) => {
      const i = notes.findIndex((n) => n.id === id);
      if (i < 0) return false;
      notes.splice(i, 1);
      return true;
    },
  };
}

const app = createApp({ notes: createNoteService(memoryRepo()), corsOrigin: "*", log: false });

const post = (body: unknown) => ({
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(body),
});

describe("API", () => {
  it("health", async () => {
    const res = await app.request("/health");
    expect(await res.json()).toEqual({ ok: true });
  });

  it("membuat, membaca, dan menghapus catatan", async () => {
    const created = await app.request("/notes", post({ title: "Halo" }));
    expect(created.status).toBe(201);
    const note = (await created.json()) as Note;
    expect(note).toMatchObject({ title: "Halo", body: "" });

    const list = (await (await app.request("/notes")).json()) as Note[];
    expect(list).toHaveLength(1);

    expect((await app.request(`/notes/${note.id}`, { method: "DELETE" })).status).toBe(204);
    expect((await app.request(`/notes/${note.id}`, { method: "DELETE" })).status).toBe(404);
  });

  it("menolak input tidak valid", async () => {
    const res = await app.request("/notes", post({ title: "" }));
    expect(res.status).toBe(400);
  });
});
