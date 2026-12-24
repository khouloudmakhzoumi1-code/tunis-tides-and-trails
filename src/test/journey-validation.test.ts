import { describe, expect, it } from "vitest";
import { registrationError, reservationError } from "@/lib/journey-validation";
describe("registration validation", () => {
 it("requires matching confirmation",()=>expect(registrationError("abcdefgh","abcdxxxx")).toBe("Passwords do not match."));
 it("requires at least eight characters",()=>expect(registrationError("short","short")).toBe("Use at least 8 characters for your password."));
 it("accepts a matching valid password",()=>expect(registrationError("abcdefgh","abcdefgh")).toBeNull());
});
describe("reservation preview",()=>{
 it("rejects past dates",()=>expect(reservationError("2026-12-23",1,"2026-12-24")).toBe("Choose today or a future date."));
 it("rejects impossible dates",()=>expect(reservationError("2027-02-30",1,"2026-12-24")).toBe("Choose today or a future date."));
 it("requires a valid participant count",()=>expect(reservationError("2026-12-24",0,"2026-12-24")).toBe("Choose between 1 and 20 participants."));
 it("accepts today for one participant",()=>expect(reservationError("2026-12-24",1,"2026-12-24")).toBeNull());
});
