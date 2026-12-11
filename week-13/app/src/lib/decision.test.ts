import { test, expect } from "vitest";
import { checkAvailability } from "./availability";
import { availabilityReason } from "./booking";
import { ROOMS } from "./rooms";

test("C3: 121 minutes is too_long and says the limit", () => {
  const room = ROOMS[0];
  const code = availabilityReason({ start: 690, end: 811, now: 540, blocked: false, bookings: [] });
  expect(code).toBe("too_long");
  const res = checkAvailability(room, 690, 811, 540, []);
  expect(res.available).toBe(false);
  expect(res.reason).toContain("120");
  expect(res.reason).toContain("121");
});
