// You can remove this file.
// It's only purpose is providing stubs for the template.

const FAILURE_RATE = 0.7;
const FAILURE_TARGET = "Alice";

function createSimulatedSender(actionName: string) {
  return (greetingId: string, name: string) => {
    if (Math.random() < FAILURE_RATE && name === FAILURE_TARGET) {
      const msg = `[👻 SIMULATED] Failed to send ${actionName}: ${greetingId} - ${name}`;
      console.error(msg);
      throw new Error(msg);
    }
    console.log(`${actionName} sent: ${greetingId} - ${name}`);
  };
}

export const sendNotification = createSimulatedSender("notification");
export const sendReminder = createSimulatedSender("reminder");
