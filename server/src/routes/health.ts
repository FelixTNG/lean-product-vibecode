import { Hono } from "hono";

export const healthRoute = new Hono();

healthRoute.get("/", (c) =>
  c.json({
    ok: true,
    service: "lean-product-vibecode",
    persistence: "ready",
  }),
);
