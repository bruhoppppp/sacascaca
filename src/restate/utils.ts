// You can remove this file.
// It's only purpose is providing stubs for the template.

export class NotificationError extends Error {
  constructor(
    message: string,
    public readonly greetingId: string,
    public readonly isRetryable: boolean,
  ) {
    super(message);
    this.name = "NotificationError";
  }
}

export function sendNotification(greetingId: string, name: string): void {
  if (!greetingId) {
    throw new NotificationError(
      "Missing greetingId for notification",
      greetingId,
      false,
    );
  }

  if (Math.random() < 0.7 && name === "Alice") {
    throw new NotificationError(
      `Transient failure sending notification ${greetingId} - ${name}`,
      greetingId,
      true,
    );
  }
  console.log(`Notification sent: ${greetingId} - ${name}`);
}

export function sendReminder(greetingId: string, name: string): void {
  if (!greetingId) {
    throw new NotificationError(
      "Missing greetingId for reminder",
      greetingId,
      false,
    );
  }

  if (Math.random() < 0.7 && name === "Alice") {
    throw new NotificationError(
      `Transient failure sending reminder ${greetingId}`,
      greetingId,
      true,
    );
  }
  console.log(`Reminder sent: ${greetingId}`);
}
