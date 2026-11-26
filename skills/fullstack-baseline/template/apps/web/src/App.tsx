import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { noteInputSchema } from "@app/shared";
import { Button } from "@app/ui";
import { api } from "./lib/api.ts";

export function App() {
  const qc = useQueryClient();
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  const notes = useQuery({
    queryKey: ["notes"],
    queryFn: async () => {
      const res = await api.notes.$get();
      if (!res.ok) throw new Error("Gagal memuat catatan");
      return res.json();
    },
  });

  const refresh = () => qc.invalidateQueries({ queryKey: ["notes"] });

  const create = useMutation({
    mutationFn: async (input: { title: string }) => {
      const res = await api.notes.$post({ json: { ...input, body: "" } });
      if (!res.ok) throw new Error("Gagal menyimpan catatan");
    },
    onSuccess: () => {
      setTitle("");
      void refresh();
    },
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      await api.notes[":id"].$delete({ param: { id } });
    },
    onSuccess: () => void refresh(),
  });

  function submit(e: FormEvent) {
    e.preventDefault();
    // Validasi yang sama dengan API, dari @app/shared.
    const parsed = noteInputSchema.safeParse({ title });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Input tidak valid");
    setError(null);
    create.mutate({ title: parsed.data.title });
  }

  return (
    <main className="mx-auto max-w-xl p-6 font-sans">
      <h1 className="mb-4 text-2xl font-semibold">Catatan</h1>

      <form onSubmit={submit} className="mb-6 flex gap-2">
        <label htmlFor="title" className="sr-only">Judul catatan</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tulis catatan…"
          className="flex-1 rounded-lg border border-neutral-300 px-3 py-2"
        />
        <Button type="submit" disabled={create.isPending}>Simpan</Button>
      </form>
      {error && <p role="alert" className="mb-4 text-sm text-red-600">{error}</p>}

      {notes.isPending && <p className="text-neutral-500">Memuat…</p>}
      {notes.isError && <p role="alert" className="text-red-600">API tidak bisa dihubungi. Sudah jalankan `pnpm dev`?</p>}
      {notes.data?.length === 0 && <p className="text-neutral-500">Belum ada catatan.</p>}

      <ul className="space-y-2">
        {notes.data?.map((n) => (
          <li key={n.id} className="flex items-center justify-between rounded-lg border border-neutral-200 px-4 py-3">
            <span>{n.title}</span>
            <Button variant="ghost" onClick={() => remove.mutate(n.id)} aria-label={`Hapus ${n.title}`}>
              Hapus
            </Button>
          </li>
        ))}
      </ul>
    </main>
  );
}
