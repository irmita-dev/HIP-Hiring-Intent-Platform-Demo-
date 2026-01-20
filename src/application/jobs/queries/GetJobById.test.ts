import { describe, expect, it } from "vitest";
import { GetJobById } from "./GetJobById";
import type { JobRepository } from "../ports/JobRepository";
import type { JobSnapshot } from "../../../domain/job/JobSnapshot";

class InMemoryJobRepository implements JobRepository {
  private store = new Map<string, JobSnapshot>();

  async create(jobId: string, snapshot: JobSnapshot): Promise<void> {
    this.store.set(jobId, snapshot);
  }

  async getById(jobId: string): Promise<JobSnapshot | null> {
    return this.store.get(jobId) ?? null;
  }

  async save(jobId: string, snapshot: JobSnapshot): Promise<void> {
    this.store.set(jobId, snapshot);
  }
}

describe("GetJobById query", () => {
  it("returns an internal job detail projection with intent score", async () => {
    const repo = new InMemoryJobRepository();
    await repo.create("job_1", {
      title: "Senior Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      budgetMin: 6000,
      budgetMax: 9000,
      decisionDeadlineIso: "2099-01-01T00:00:00.000Z",
      interviewLimit: 2,
      depositCommitted: true,
      interviewsUsed: 1,
      status: "OPEN",
      frozenReason: null,
      closeReason: null,
      intentPenalty: 0,
    });

    const query = new GetJobById(repo);
    const result = await query.execute({ jobId: "job_1" });

    expect(result.jobId).toBe("job_1");
    expect(result.title).toBe("Senior Engineer");
    expect(result.intent.score).toBeGreaterThan(0);
    expect(result.intent.label).toBe("HIGH");
    expect(result.interviews.used).toBe(1);
    expect(result.interviews.limit).toBe(2);
  });

  it("throws when job does not exist", async () => {
    const repo = new InMemoryJobRepository();
    const query = new GetJobById(repo);

    await expect(query.execute({ jobId: "job_missing" })).rejects.toThrow(/not found/i);
  });
});
