import { describe, expect, it } from "vitest";
import { Job } from "./Job";

describe("Job interview quota enforcement", () => {
  it("freezes the job once interview limit is reached", () => {
    const job = Job.create({
      title: "Senior Frontend Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: false,
      budgetMin: 6000,
      budgetMax: 9000,
      decisionDeadline: new Date("2099-01-01"),
      interviewLimit: 2,
      depositCommitted: false,
    });

    job.simulateInterview();
    job.simulateInterview();

    expect(job.isFrozen()).toBe(true);
    expect(job.frozenReason()).toBe("INTERVIEW_QUOTA_EXCEEDED");
  });

  it("rejects additional interviews once the job is no longer open", () => {
  const job = Job.create({
    title: "Backend Engineer",
    hiringOwnerEmail: "owner@acme.com",
    hiringOwnerVerified: true,
    budgetMin: 5000,
    budgetMax: 8000,
    decisionDeadline: new Date("2099-01-01"),
    interviewLimit: 1,
    depositCommitted: true,
  });

  job.simulateInterview();
  expect(job.isFrozen()).toBe(true);

  expect(() => job.simulateInterview()).toThrow();
  });
})
