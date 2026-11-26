import type { Note, NoteInput } from "@app/shared";

// Service = logika bisnis. Tidak tahu soal HTTP; mudah dites dengan repository palsu.
export interface NoteRepository {
  list(): Promise<Note[]>;
  create(input: NoteInput): Promise<Note>;
  remove(id: string): Promise<boolean>;
}

export function createNoteService(repo: NoteRepository) {
  return {
    list: () => repo.list(),
    create: (input: NoteInput) => repo.create(input),
    remove: (id: string) => repo.remove(id),
  };
}

export type NoteService = ReturnType<typeof createNoteService>;
