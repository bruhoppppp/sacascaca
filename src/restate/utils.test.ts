import { describe, it, expect, vi, beforeEach } from "vitest";
import { sendNotification, sendReminder } from "./utils";

describe("sendNotification", () => {
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("logs success for non-Alice names", () => {
    sendNotification("id-1", "Bob");
    expect(console.log).toHaveBeenCalledWith("Notification sent: id-1 - Bob");
  });

  it("always succeeds when name is not Alice", () => {
    for (let i = 0; i < 20; i++) {
      expect(() => sendNotification(`id-${i}`, "Bob")).not.toThrow();
    }
  });

  it("succeeds for Alice when Math.random() >= 0.7", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.8);
    sendNotification("id-1", "Alice");
    expect(console.log).toHaveBeenCalledWith(
      "Notification sent: id-1 - Alice"
    );
  });

  it("throws for Alice when Math.random() < 0.7", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.3);
    expect(() => sendNotification("id-1", "Alice")).toThrowError(
      /Failed to send notification id-1 - Alice/
    );
  });

  it("logs error before throwing for Alice", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.1);
    try {
      sendNotification("id-2", "Alice");
    } catch {
      // expected
    }
    expect(console.error).toHaveBeenCalledWith(
      expect.stringContaining("Failed to send notification: id-2 - Alice")
    );
  });

  it("includes greeting ID and name in success log", () => {
    sendNotification("uuid-abc", "Charlie");
    expect(console.log).toHaveBeenCalledWith(
      "Notification sent: uuid-abc - Charlie"
    );
  });
});

describe("sendReminder", () => {
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("logs success for non-Alice names", () => {
    sendReminder("id-1", "Bob");
    expect(console.log).toHaveBeenCalledWith("Reminder sent: id-1");
  });

  it("always succeeds when name is not Alice", () => {
    for (let i = 0; i < 20; i++) {
      expect(() => sendReminder(`id-${i}`, "Bob")).not.toThrow();
    }
  });

  it("succeeds for Alice when Math.random() >= 0.7", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.9);
    sendReminder("id-1", "Alice");
    expect(console.log).toHaveBeenCalledWith("Reminder sent: id-1");
  });

  it("throws for Alice when Math.random() < 0.7", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    expect(() => sendReminder("id-1", "Alice")).toThrowError(
      /Failed to send reminder: id-1/
    );
  });

  it("logs error before throwing for Alice", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.2);
    try {
      sendReminder("id-3", "Alice");
    } catch {
      // expected
    }
    expect(console.error).toHaveBeenCalledWith(
      expect.stringContaining("Failed to send reminder: id-3")
    );
  });

  it("includes greeting ID in success log", () => {
    sendReminder("uuid-xyz", "Dave");
    expect(console.log).toHaveBeenCalledWith("Reminder sent: uuid-xyz");
  });

  it("handles empty name without throwing", () => {
    expect(() => sendReminder("id-1", "")).not.toThrow();
  });
});
