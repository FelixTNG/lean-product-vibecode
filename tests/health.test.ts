import { describe, expect, it } from "vitest";
import { healthRoute } from "../server/src/routes/health";

describe("API health", () => {
  it("returns ok without a database", async () => {
    const response = await healthRoute.request("/");
    expect(response.status).toBe(200);
    const body = (await response.json()) as { ok: boolean };
    expect(body.ok).toBe(true);
  });
});
