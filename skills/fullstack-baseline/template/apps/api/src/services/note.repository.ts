import type { Db } from "@app/db";
import type { NoteRepository } from "./note.service.ts";

type Row = { id: string; title: string; body: string; createdAt: Date };

const toNote = (row: Row) => ({ ...row, createdAt: row.createdAt.toISOString() });

// Repository = satu-satunya tempat yang menyentuh Prisma.
export function createPrismaNoteRepository(db: Db): NoteRepository {
  return {
    async list() {
      const rows = await db.note.findMany({ orderBy: { createdAt: "desc" } });
      return rows.map(toNote);
    },
    async create(input) {
      return toNote(await db.note.create({ data: input }));
    },
    async remove(id) {
      const { count } = await db.note.deleteMany({ where: { id } });
      return count > 0;
    },
  };
}
