import { describe, expect, it } from "vitest";
import { GetCandidateJobView } from "./GetCandidateJobView";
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

describe("GetCandidateJobView query", () => {
  it("returns a read-only candidate projection with enforced signals", async () => {
    const repo = new InMemoryJobRepository();
    await repo.create("job_public", {
      title: "Full-stack Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      budgetMin: 6000,
      budgetMax: 9000,
      decisionDeadlineIso: "2099-01-01T00:00:00.000Z",
      interviewLimit: 2,
      depositCommitted: true,
      interviewsUsed: 2,
      status: "FROZEN",
      frozenReason: "INTERVIEW_QUOTA_EXCEEDED",
      closeReason: null,
      intentPenalty: 0,
    });

    const query = new GetCandidateJobView(repo);
    const result = await query.execute({ jobId: "job_public" });

    expect(result.jobId).toBe("job_public");
    expect(result.intent.label).toBe("HIGH");
    expect(result.interviews.used).toBe(2);
    expect(result.interviews.limit).toBe(2);
    expect(result.frozen).toBe(true);
    expect(result.hiringOwner.verified).toBe(true);
    expect(result.commitment.depositCommitted).toBe(true);
  });
});