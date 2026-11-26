import { z } from "zod";

// Satu sumber kebenaran untuk bentuk data: dipakai API (validasi) dan web (form + tipe).
export const noteInputSchema = z.object({
  title: z.string().trim().min(1, "Judul wajib diisi").max(120),
  body: z.string().trim().max(2000).default(""),
});

export type NoteInput = z.infer<typeof noteInputSchema>;

export type Note = NoteInput & {
  id: string;
  createdAt: string;
};
