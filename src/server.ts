import * as restate from "@restatedev/restate-sdk";
import { greeter } from "./restate/greeter";

const port = parseInt(process.env.PORT ?? "9080", 10);

restate
  .serve({ port, services: [greeter] })
  .then((boundPort) => {
    console.log(`Restate service listening on port ${boundPort}`);
  })
  .catch((err) => {
    console.error("Failed to start Restate service:", err);
    process.exit(1);
  });
