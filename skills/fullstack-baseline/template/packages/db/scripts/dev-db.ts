import { startPrismaDevServer } from "@prisma/dev";

// Postgres lokal tanpa Docker (PGlite di proses Node). Hanya untuk development.
// Port tetap agar DATABASE_URL di .env tidak perlu diganti tiap kali dijalankan.
const server = await startPrismaDevServer({
  name: process.env.DEV_DB_NAME ?? "my-fullstack",
  persistenceMode: "stateful",
  databasePort: 51214,
  shadowDatabasePort: 51215,
});

console.log("Database lokal siap. Pastikan .env berisi:");
console.log(`DATABASE_URL="${server.database.prismaORMConnectionString}"`);
console.log("Ctrl+C untuk berhenti (data tetap tersimpan).");

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => void server.close().finally(() => process.exit(0)));
}
