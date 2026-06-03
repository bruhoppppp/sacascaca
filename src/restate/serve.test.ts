import { describe, it, expect, vi } from "vitest";

vi.mock("@restatedev/restate-sdk/fetch", () => ({
  createEndpointHandler: vi.fn().mockReturnValue(
    vi.fn().mockResolvedValue(new Response("OK"))
  ),
}));

vi.mock("./greeter", () => ({
  greeter: { name: "Greeter", handlers: {} },
}));

import { serve } from "./serve";
import { createEndpointHandler } from "@restatedev/restate-sdk/fetch";

describe("serve", () => {
  it("returns an object with POST and GET handlers", () => {
    const handlers = serve();
    expect(handlers).toHaveProperty("POST");
    expect(handlers).toHaveProperty("GET");
  });

  it("POST handler is a function", () => {
    const { POST } = serve();
    expect(typeof POST).toBe("function");
  });

  it("GET handler is a function", () => {
    const { GET } = serve();
    expect(typeof GET).toBe("function");
  });

  it("creates endpoint with the greeter service", () => {
    serve();
    expect(createEndpointHandler).toHaveBeenCalledWith({
      services: [{ name: "Greeter", handlers: {} }],
    });
  });

  it("POST handler forwards the request to the endpoint", async () => {
    const { POST } = serve();
    const req = new Request("http://localhost/restate", { method: "POST" });
    const response = await POST(req);
    expect(response).toBeInstanceOf(Response);
  });

  it("GET handler forwards the request to the endpoint", async () => {
    const { GET } = serve();
    const req = new Request("http://localhost/restate", { method: "GET" });
    const response = await GET(req);
    expect(response).toBeInstanceOf(Response);
  });
});
