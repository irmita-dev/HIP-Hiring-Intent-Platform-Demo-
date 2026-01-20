import { describe, expect, it } from "vitest";
import { Job } from "./Job";
import { FakeClock } from "../shared/clock/FakeClock";

describe("Job decision deadline enforcement", () => {
  it("freezes the job when the decision deadline passes without a decision", () => {
    const clock = new FakeClock(new Date("2030-01-10T10:00:00.000Z"));

    const job = Job.create(
      {
        title: "Full-stack Engineer",
        hiringOwnerEmail: "owner@acme.com",
        hiringOwnerVerified: true,
        budgetMin: 6000,
        budgetMax: 9000,
        decisionDeadline: new Date("2030-01-10T09:59:00.000Z"),
        interviewLimit: 3,
        depositCommitted: true,
      },
      { clock }
    );

    job.enforceDeadline();

    expect(job.isFrozen()).toBe(true);
    expect(job.frozenReason()).toBe("DECISION_DEADLINE_PASSED");
  });

  it("does not freeze the job when deadline is in the future", () => {
    const clock = new FakeClock(new Date("2030-01-10T10:00:00.000Z"));

    const job = Job.create(
      {
        title: "Frontend Engineer",
        hiringOwnerEmail: "owner@acme.com",
        hiringOwnerVerified: false,
        budgetMin: 5000,
        budgetMax: 8000,
        decisionDeadline: new Date("2030-01-10T10:01:00.000Z"),
        interviewLimit: 2,
        depositCommitted: false,
      },
      { clock }
    );

    job.enforceDeadline();

    expect(job.isFrozen()).toBe(false);
  });

  it("does not freeze the job when decision deadline is not set", () => {
    const clock = new FakeClock(new Date("2030-01-10T10:00:00.000Z"));

    const job = Job.create(
      {
        title: "Backend Engineer",
        hiringOwnerEmail: "owner@acme.com",
        hiringOwnerVerified: true,
        budgetMin: 5000,
        budgetMax: 8000,
        decisionDeadline: null,
        interviewLimit: 2,
        depositCommitted: true,
      },
      { clock }
    );

    job.enforceDeadline();

    expect(job.isFrozen()).toBe(false);
  });
});
