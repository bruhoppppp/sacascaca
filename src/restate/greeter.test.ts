import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("./utils", () => ({
  sendNotification: vi.fn(),
  sendReminder: vi.fn(),
}));

import { greeter } from "./greeter";
import { sendNotification, sendReminder } from "./utils";

const mockedSendNotification = vi.mocked(sendNotification);
const mockedSendReminder = vi.mocked(sendReminder);

function createMockContext() {
  return {
    rand: {
      uuidv4: vi.fn().mockReturnValue("mock-uuid-1234"),
    },
    run: vi.fn((_label: string, fn: () => unknown) => fn()),
    sleep: vi.fn().mockResolvedValue(undefined),
  };
}

// The Restate SDK stores handlers under `service`, not `handlers`
const greetHandler = (greeter as unknown as { service: Record<string, (...args: unknown[]) => Promise<unknown>> }).service.greet;

describe("greeter service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("has the correct service name", () => {
    expect(greeter.name).toBe("Greeter");
  });

  it("exposes a greet handler", () => {
    expect(typeof greetHandler).toBe("function");
  });

  describe("greet handler logic", () => {
    it("returns a greeting with the provided name", async () => {
      const ctx = createMockContext();
      const result = await greetHandler(ctx, { name: "World" });
      expect(result).toEqual({ result: "You said hi to World!" });
    });

    it("calls sendNotification with the generated uuid and name", async () => {
      const ctx = createMockContext();
      await greetHandler(ctx, { name: "TestUser" });
      expect(mockedSendNotification).toHaveBeenCalledWith(
        "mock-uuid-1234",
        "TestUser"
      );
    });

    it("calls sendReminder with the generated uuid and name", async () => {
      const ctx = createMockContext();
      await greetHandler(ctx, { name: "TestUser" });
      expect(mockedSendReminder).toHaveBeenCalledWith(
        "mock-uuid-1234",
        "TestUser"
      );
    });

    it("calls ctx.sleep with 1 second between notification and reminder", async () => {
      const ctx = createMockContext();
      await greetHandler(ctx, { name: "World" });
      expect(ctx.sleep).toHaveBeenCalledWith({ seconds: 1 });
    });

    it("generates a UUID for the greeting ID", async () => {
      const ctx = createMockContext();
      await greetHandler(ctx, { name: "World" });
      expect(ctx.rand.uuidv4).toHaveBeenCalledOnce();
    });

    it("executes steps in order: notification, sleep, reminder", async () => {
      const callOrder: string[] = [];
      const ctx = createMockContext();
      ctx.run = vi.fn(async (_label: string, fn: () => unknown) => {
        callOrder.push(_label);
        return fn();
      });
      ctx.sleep = vi.fn(async () => {
        callOrder.push("sleep");
      });

      await greetHandler(ctx, { name: "World" });
      expect(callOrder).toEqual(["Notification", "sleep", "Reminder"]);
    });

    it("uses different UUIDs for different invocations", async () => {
      const ctx1 = createMockContext();
      ctx1.rand.uuidv4.mockReturnValue("uuid-aaa");
      await greetHandler(ctx1, { name: "A" });
      expect(mockedSendNotification).toHaveBeenCalledWith("uuid-aaa", "A");

      vi.clearAllMocks();
      const ctx2 = createMockContext();
      ctx2.rand.uuidv4.mockReturnValue("uuid-bbb");
      await greetHandler(ctx2, { name: "B" });
      expect(mockedSendNotification).toHaveBeenCalledWith("uuid-bbb", "B");
    });
  });
});
