import * as restate from "@restatedev/restate-sdk/fetch";
import { greeter } from "@/restate/greeter";

const endpoint = restate.createEndpointHandler({ services: [greeter] });

async function handleRequest(req: Request): Promise<Response> {
  try {
    return await endpoint(req);
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Unknown internal error";
    console.error("Restate endpoint error:", message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export const serve = () => {
  return {
    POST: (req: Request) => handleRequest(req),
    GET: (req: Request) => handleRequest(req),
  };
};
