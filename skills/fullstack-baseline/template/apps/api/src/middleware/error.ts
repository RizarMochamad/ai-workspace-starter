import type { ErrorHandler } from "hono";
import { HTTPException } from "hono/http-exception";

// Error tak terduga tidak membocorkan detail ke klien; detailnya hanya di log server.
export const onError: ErrorHandler = (err, c) => {
  if (err instanceof HTTPException) return err.getResponse();
  console.error(err);
  return c.json({ error: "Terjadi kesalahan di server" }, 500);
};
