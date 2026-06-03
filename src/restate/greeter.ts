import * as restate from "@restatedev/restate-sdk";
import { TerminalError } from "@restatedev/restate-sdk";
import {
  sendNotification,
  sendReminder,
  NotificationError,
} from "@/restate/utils";

import { z } from "zod";

const Greeting = z.object({
  name: z.string().min(1),
});

const GreetingResponse = z.object({
  result: z.string(),
});

function toRestateError(err: unknown): never {
  if (err instanceof NotificationError && !err.isRetryable) {
    throw new TerminalError(err.message, { errorCode: 400 });
  }
  throw err;
}

export const greeter = restate.service({
  name: "Greeter",
  handlers: {
    greet: restate.createServiceHandler(
      {
        input: restate.serde.schema(Greeting),
        output: restate.serde.schema(GreetingResponse),
      },
      async (ctx: restate.Context, { name }) => {
        const greetingId = ctx.rand.uuidv4();

        try {
          await ctx.run("Notification", () =>
            sendNotification(greetingId, name),
          );
        } catch (err) {
          toRestateError(err);
        }

        await ctx.sleep({ seconds: 1 });

        try {
          await ctx.run("Reminder", () => sendReminder(greetingId, name));
        } catch (err) {
          toRestateError(err);
        }

        return { result: `You said hi to ${name}!` };
      },
    ),
  },
});

export type Greeter = typeof greeter;
