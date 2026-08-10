import { Hono } from "hono";
import { prisma } from "../lib/db";

export const recordsRoute = new Hono();

recordsRoute.get("/", async (c) => {
  const records = await prisma.record.findMany({
    orderBy: { createdAt: "desc" },
  });
  return c.json({ records });
});

recordsRoute.get("/:id", async (c) => {
  const record = await prisma.record.findUnique({
    where: { id: c.req.param("id") },
  });
  if (!record) {
    return c.json({ error: "Not found" }, 404);
  }
  return c.json({ record });
});

recordsRoute.post("/", async (c) => {
  const body = await c.req.json<{ title?: string; payload?: unknown }>();
  const title = body.title?.trim();
  if (!title) {
    return c.json({ error: "title is required" }, 400);
  }
  const record = await prisma.record.create({
    data: {
      title,
      payload:
        typeof body.payload === "string"
          ? body.payload
          : JSON.stringify(body.payload ?? {}),
    },
  });
  return c.json({ record }, 201);
});

recordsRoute.delete("/:id", async (c) => {
  try {
    await prisma.record.delete({ where: { id: c.req.param("id") } });
    return c.json({ ok: true });
  } catch {
    return c.json({ error: "Not found" }, 404);
  }
});
