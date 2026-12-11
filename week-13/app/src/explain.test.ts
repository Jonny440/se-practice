import { expect, test, vi } from "vitest";
import { availabilityReason } from "./lib/booking";
import { explainAvailability, mockAdapter, type ExplainInput } from "./explain";

const booking = { start: 660, end: 720, now: 540, blocked: false, bookings: [{ start: 600, end: 660 }] };
const input: ExplainInput = { roomLabel: "A101", start: "11:00", end: "12:00", isAvailable: true, reasonCode: "available" };

test("E1 F1: adjacent booking remains available and explanation agrees", async () => {
  expect(availabilityReason(booking)).toBe("available");
  expect(await explainAvailability(input, mockAdapter)).toMatch(/\bavailable\b/i);
});
test("E2 F2: overlap is unavailable and explained", async () => {
  const code = availabilityReason({ ...booking, start: 630, end: 690 });
  expect(code).toBe("overlap");
  expect(await explainAvailability({ ...input, start: "10:30", end: "11:30", isAvailable: false, reasonCode: code })).toMatch(/unavailable.*overlap/i);
});
test("E3 F1: blocked room", () => expect(availabilityReason({ ...booking, blocked: true })).toBe("room_blocked"));
test("E4 F1: invalid interval", () => expect(availabilityReason({ ...booking, start: 750, end: 720 })).toBe("invalid_time"));
test("E5 F1: past time", () => expect(availabilityReason({ ...booking, start: 480, end: 510 })).toBe("past_time"));
test("E6 F3: blank room is rejected before adapter", async () => {
  const adapter = vi.fn(mockAdapter);
  await expect(explainAvailability({ ...input, roomLabel: "  " }, adapter)).rejects.toThrow();
  expect(adapter).not.toHaveBeenCalled();
});
test("E7 F3: long room is rejected", async () => {
  await expect(explainAvailability({ ...input, roomLabel: "x".repeat(500) })).rejects.toThrow();
});
test("E8 F4: timeout returns fallback", async () => {
  const never = () => new Promise<{ explanation: string }>(() => {});
  expect(await explainAvailability(input, never, 10)).toBe("The room is available for the requested time.");
});
test("E9 F4: adapter failure returns fallback", async () => {
  expect(await explainAvailability(input, async () => { throw new Error("failed"); })).toBe("The room is available for the requested time.");
});
test("F2: contradictory or invented output is replaced", async () => {
  expect(await explainAvailability(input, async () => ({ explanation: "Unavailable at 15:00." }))).toBe("The room is available for the requested time.");
});
test("F3: inconsistent status and reason are rejected", async () => {
  await expect(explainAvailability({ ...input, isAvailable: false })).rejects.toThrow();
});
test("V1 F2: a safe valid adapter sentence is retained", async () => {
  expect(await explainAvailability(input, async () => ({ explanation: "Available from 11:00 to 12:00." }))).toBe("Available from 11:00 to 12:00.");
});
test("V2 F3: an invalid interval cannot be labelled available", async () => {
  await expect(explainAvailability({ ...input, start: "12:30", end: "12:00" })).rejects.toThrow();
});
