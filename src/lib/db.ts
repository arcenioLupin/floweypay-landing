import postgres from "postgres";

// This module is server-only. Never import it from client components.
// DATABASE_URL must be set in .env.local (local) or as an environment
// variable in the deployment environment.

declare global {
  // Preserve the connection across hot-reloads in Next.js dev mode.
  // eslint-disable-next-line no-var
  var _pgClient: ReturnType<typeof postgres> | undefined;
}

function createClient(): ReturnType<typeof postgres> {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL environment variable is not set. " +
        "Add it to .env.local for local development."
    );
  }
  return postgres(url, {
    max: 10,
    idle_timeout: 20,
    connect_timeout: 10,
    ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
  });
}

// In development, reuse the global instance to avoid exhausting connections
// during hot module replacement.
const sql =
  process.env.NODE_ENV === "development"
    ? (global._pgClient ?? (global._pgClient = createClient()))
    : createClient();

export default sql;
