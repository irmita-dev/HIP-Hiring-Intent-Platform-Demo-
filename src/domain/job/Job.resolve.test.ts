import { describe, expect, it } from "vitest";
import { Job } from "./Job";

describe("Job resolution outcomes", () => {
  it("allows hiring once the job is frozen", () => {
    const job = Job.create({
      title: "Senior Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      budgetMin: 6000,
      budgetMax: 9000,
      decisionDeadline: new Date("2099-01-01"),
      interviewLimit: 1,
      depositCommitted: true,
    });

    job.simulateInterview();
    expect(job.isFrozen()).toBe(true);

    job.markHired();

    expect(job.status()).toBe("HIRED");
    expect(job.isFrozen()).toBe(false);
  });

  it("allows closing once the job is frozen and stores a structured reason", () => {
    const job = Job.create({
      title: "Backend Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      budgetMin: 5000,
      budgetMax: 8000,
      decisionDeadline: new Date("2099-01-01"),
      interviewLimit: 1,
      depositCommitted: false,
    });

    job.simulateInterview();
    expect(job.isFrozen()).toBe(true);

    job.close({
      reason: "HIRING_FREEZE",
      details: "Budget was cut after Q1 revision.",
    });

    expect(job.status()).toBe("CLOSED");
    expect(job.closeReason()?.reason).toBe("HIRING_FREEZE");
    expect(job.isFrozen()).toBe(false);
  });

  it("rejects resolving a job that is not frozen", () => {
    const job = Job.create({
      title: "Frontend Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: false,
      budgetMin: 5000,
      budgetMax: 8000,
      decisionDeadline: new Date("2099-01-01"),
      interviewLimit: 2,
      depositCommitted: false,
    });

    expect(job.isFrozen()).toBe(false);

    expect(() => job.markHired()).toThrowError(/frozen/i);
    expect(() =>
      job.close({ reason: "ROLE_FILLED_INTERNAL", details: "Moved someone internally." })
    ).toThrowError(/frozen/i);
  });

  it("exposes a closure penalty signal to affect intent score", () => {
    const job = Job.create({
      title: "Data Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      budgetMin: 6000,
      budgetMax: 9000,
      decisionDeadline: new Date("2099-01-01"),
      interviewLimit: 1,
      depositCommitted: true,
    });

    job.simulateInterview();
    job.close({ reason: "NO_DECISION", details: "Stakeholders did not decide in time." });

    expect(job.intentPenalty()).toBeGreaterThan(0);
  });
});
