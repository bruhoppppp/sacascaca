import * as restate from "@restatedev/restate-sdk";
import { greeter } from "./restate/greeter";

const PORT = parseInt(process.env.PORT || "9080", 10);

restate.serve({
  services: [greeter],
  port: PORT,
});

console.log(`Restate service listening on port ${PORT}`);
