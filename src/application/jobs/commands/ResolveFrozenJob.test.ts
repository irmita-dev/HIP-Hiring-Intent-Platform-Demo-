import { describe, expect, it } from "vitest";
import { CreateJob } from "./CreateJob";
import { SimulateInterview } from "./SimulateInterview";
import { ResolveFrozenJob } from "./ResolveFrozenJob";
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

describe("ResolveFrozenJob command", () => {
  it("marks a frozen job as hired", async () => {
    const repo = new InMemoryJobRepository();
    const createJob = new CreateJob(repo);
    const simulateInterview = new SimulateInterview(repo);
    const resolve = new ResolveFrozenJob(repo);

    const { jobId } = await createJob.execute({
      title: "Full-stack Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      budgetMin: 6000,
      budgetMax: 9000,
      decisionDeadlineIso: "2099-01-01T00:00:00.000Z",
      interviewLimit: 1,
      depositCommitted: true,
    });

    await simulateInterview.execute({ jobId });

    const after = await resolve.execute({ jobId, outcome: { type: "HIRED" } });

    expect(after.status).toBe("HIRED");
    expect(after.intentPenalty).toBe(0);
  });

  it("closes a frozen job with a structured reason and exposes penalty", async () => {
    const repo = new InMemoryJobRepository();
    const createJob = new CreateJob(repo);
    const simulateInterview = new SimulateInterview(repo);
    const resolve = new ResolveFrozenJob(repo);

    const { jobId } = await createJob.execute({
      title: "Data Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      budgetMin: 6000,
      budgetMax: 9000,
      decisionDeadlineIso: "2099-01-01T00:00:00.000Z",
      interviewLimit: 1,
      depositCommitted: true,
    });

    await simulateInterview.execute({ jobId });

    const after = await resolve.execute({
      jobId,
      outcome: {
        type: "CLOSED",
        reason: "NO_DECISION",
        details: "Stakeholders did not decide in time.",
      },
    });

    expect(after.status).toBe("CLOSED");
    expect(after.closeReason?.reason).toBe("NO_DECISION");
    expect(after.intentPenalty).toBeGreaterThan(0);
  });

  it("rejects resolving when job is not frozen", async () => {
    const repo = new InMemoryJobRepository();
    const createJob = new CreateJob(repo);
    const resolve = new ResolveFrozenJob(repo);

    const { jobId } = await createJob.execute({
      title: "Frontend Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: false,
      budgetMin: 5000,
      budgetMax: 8000,
      decisionDeadlineIso: "2099-01-01T00:00:00.000Z",
      interviewLimit: 2,
      depositCommitted: false,
    });

    await expect(resolve.execute({ jobId, outcome: { type: "HIRED" } })).rejects.toThrow(/frozen/i);
  });
});