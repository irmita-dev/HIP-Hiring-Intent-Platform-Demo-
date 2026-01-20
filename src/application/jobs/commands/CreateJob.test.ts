import { describe, expect, it } from "vitest";
import { CreateJob } from "./CreateJob";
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

describe("CreateJob command", () => {
  it("creates a job and persists it via repository", async () => {
    const repo = new InMemoryJobRepository();
    const command = new CreateJob(repo);

    const result = await command.execute({
      title: "Senior Frontend Engineer",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: false,
      budgetMin: 6000,
      budgetMax: 9000,
      decisionDeadlineIso: "2099-01-01T00:00:00.000Z",
      interviewLimit: 2,
      depositCommitted: false,
    });

    expect(result.jobId).toMatch(/^job_/);

    const persisted = await repo.getById(result.jobId);
    expect(persisted).not.toBeNull();
    expect(persisted?.title).toBe("Senior Frontend Engineer");
  });
});
