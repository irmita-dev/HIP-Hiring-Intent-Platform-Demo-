import { describe, expect, it } from "vitest";
import { HiringIntentScore } from "./HiringIntentScore";

describe("HiringIntentScore", () => {
  it("returns a higher score when all real signals are present", () => {
    // I compare scores to ensure the model is deterministic and driven by explicit signals.
    const low = HiringIntentScore.compute({
      budgetMin: null,
      budgetMax: null,
      hiringOwnerEmail: null,
      hiringOwnerVerified: false,
      decisionDeadline: null,
      interviewLimit: null,
      depositCommitted: false,
      closurePenalty: 0,
    });

    const high = HiringIntentScore.compute({
      budgetMin: 6000,
      budgetMax: 9000,
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      decisionDeadline: new Date("2099-01-01"),
      interviewLimit: 3,
      depositCommitted: true,
      closurePenalty: 0,
    });

    expect(high.score).toBeGreaterThan(low.score);
    expect(high.label).toBe("HIGH");
  });

  it("applies a penalty after closing a role", () => {
    // I model penalties explicitly because accountability must be visible and measurable.
    const before = HiringIntentScore.compute({
      budgetMin: 6000,
      budgetMax: 9000,
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      decisionDeadline: new Date("2099-01-01"),
      interviewLimit: 3,
      depositCommitted: true,
      closurePenalty: 0,
    });

    const after = HiringIntentScore.compute({
      budgetMin: 6000,
      budgetMax: 9000,
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      decisionDeadline: new Date("2099-01-01"),
      interviewLimit: 3,
      depositCommitted: true,
      closurePenalty: 20,
    });

    expect(after.score).toBeLessThan(before.score);
  });
});
