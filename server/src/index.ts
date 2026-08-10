import "dotenv/config";
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { healthRoute } from "./routes/health";
import { recordsRoute } from "./routes/records";

export const app = new Hono();

app.use(
  "/api/*",
  cors({
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  }),
);

app.route("/api/health", healthRoute);
app.route("/api/records", recordsRoute);

app.notFound((c) => c.json({ error: "Not found" }, 404));

const port = Number(process.env.PORT) || 8787;

if (process.env.VITEST !== "true") {
  serve({ fetch: app.fetch, port }, () => {
    console.log(`API listening on http://127.0.0.1:${port}`);
  });
}
