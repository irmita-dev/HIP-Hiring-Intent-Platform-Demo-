import { describe, expect, it } from "vitest";
import { CreateJob } from "./CreateJob";
import { SimulateInterview } from "./SimulateInterview";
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

describe("SimulateInterview command", () => {
  it("increments interview usage and freezes when limit is reached", async () => {
    const repo = new InMemoryJobRepository();
    const createJob = new CreateJob(repo);
    const simulateInterview = new SimulateInterview(repo);

    const { jobId } = await createJob.execute({
      title: "Backend Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      budgetMin: 5000,
      budgetMax: 8000,
      decisionDeadlineIso: "2099-01-01T00:00:00.000Z",
      interviewLimit: 1,
      depositCommitted: true,
    });

    const after = await simulateInterview.execute({ jobId });

    expect(after.status).toBe("FROZEN");
    expect(after.frozenReason).toBe("INTERVIEW_QUOTA_EXCEEDED");
    expect(after.interviewsUsed).toBe(1);
    expect(after.interviewLimit).toBe(1);
  });

  it("throws when job does not exist", async () => {
    const repo = new InMemoryJobRepository();
    const simulateInterview = new SimulateInterview(repo);

    await expect(simulateInterview.execute({ jobId: "job_missing" })).rejects.toThrow(/not found/i);
  });
});