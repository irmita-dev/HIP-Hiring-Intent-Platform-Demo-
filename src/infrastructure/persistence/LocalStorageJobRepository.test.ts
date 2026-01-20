import { describe, expect, it, beforeEach } from "vitest";
import { LocalStorageJobRepository } from "./LocalStorageJobRepository";
import type { JobSnapshot } from "../../domain/job/JobSnapshot";

describe("LocalStorageJobRepository", () => {
  const storageKey = "hip_jobs_test";
  let repo: LocalStorageJobRepository;

  beforeEach(() => {
    localStorage.clear();
    repo = new LocalStorageJobRepository(storageKey);
  });

  it("creates and retrieves a job snapshot", async () => {
    const snapshot: JobSnapshot = {
      title: "Senior Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      budgetMin: 6000,
      budgetMax: 9000,
      decisionDeadlineIso: "2099-01-01T00:00:00.000Z",
      interviewLimit: 2,
      depositCommitted: true,
      interviewsUsed: 0,
      status: "OPEN",
      frozenReason: null,
      closeReason: null,
      intentPenalty: 0,
    };

    await repo.create("job_1", snapshot);

    const loaded = await repo.getById("job_1");
    expect(loaded).not.toBeNull();
    expect(loaded?.title).toBe("Senior Engineer");
  });

  it("updates an existing job snapshot", async () => {
    const snapshot: JobSnapshot = {
      title: "Engineer",
      hiringOwnerEmail: null,
      hiringOwnerVerified: false,
      budgetMin: null,
      budgetMax: null,
      decisionDeadlineIso: null,
      interviewLimit: 1,
      depositCommitted: false,
      interviewsUsed: 0,
      status: "OPEN",
      frozenReason: null,
      closeReason: null,
      intentPenalty: 0,
    };

    await repo.create("job_2", snapshot);
    await repo.save("job_2", { ...snapshot, status: "FROZEN" });

    const loaded = await repo.getById("job_2");
    expect(loaded?.status).toBe("FROZEN");
  });

  it("lists all stored jobs", async () => {
    await repo.create("job_a", minimalSnapshot("A"));
    await repo.create("job_b", minimalSnapshot("B"));

    const list = await repo.list();

    expect(list).toHaveLength(2);
    expect(list.map((x) => x.jobId)).toContain("job_a");
    expect(list.map((x) => x.jobId)).toContain("job_b");
  });

  it("returns null when job does not exist", async () => {
    const loaded = await repo.getById("missing");
    expect(loaded).toBeNull();
  });
});

function minimalSnapshot(title: string): JobSnapshot {
  return {
    title,
    hiringOwnerEmail: null,
    hiringOwnerVerified: false,
    budgetMin: null,
    budgetMax: null,
    decisionDeadlineIso: null,
    interviewLimit: 1,
    depositCommitted: false,
    interviewsUsed: 0,
    status: "OPEN",
    frozenReason: null,
    closeReason: null,
    intentPenalty: 0,
  };
}