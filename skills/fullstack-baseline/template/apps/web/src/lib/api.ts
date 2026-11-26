import { hc } from "hono/client";
import type { AppType } from "@app/api";

// Klien bertipe: path, body, dan respons mengikuti definisi route di apps/api.
export const api = hc<AppType>(import.meta.env.VITE_API_URL ?? "http://localhost:3001");
