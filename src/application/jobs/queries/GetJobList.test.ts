import { describe, expect, it } from "vitest";
import { GetJobList } from "./GetJobList";
import type { JobListRepository } from "../ports/JobListRepository";
import type { JobSnapshot } from "../../../domain/job/JobSnapshot";

class InMemoryJobListRepository implements JobListRepository {
  private readonly store = new Map<string, JobSnapshot>();

  public async list(): Promise<Array<{ jobId: string; snapshot: JobSnapshot }>> {
    return Array.from(this.store.entries()).map(([jobId, snapshot]) => ({ jobId, snapshot }));
  }

  public seed(jobId: string, snapshot: JobSnapshot): void {
    // I keep seeding explicit because tests must be readable and deterministic.
    this.store.set(jobId, snapshot);
  }
}

describe("GetJobList query", () => {
  it("returns list items with intent score and status", async () => {
    const repo = new InMemoryJobListRepository();

    repo.seed("job_1", {
      title: "Low Intent Role",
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
    });

    repo.seed("job_2", {
      title: "High Intent Role",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      budgetMin: 6000,
      budgetMax: 9000,
      decisionDeadlineIso: "2099-01-01T00:00:00.000Z",
      interviewLimit: 3,
      depositCommitted: true,
      interviewsUsed: 0,
      status: "OPEN",
      frozenReason: null,
      closeReason: null,
      intentPenalty: 0,
    });

    const query = new GetJobList(repo);
    const result = await query.execute();

    expect(result.items).toHaveLength(2);

    const high = result.items.find((x) => x.jobId === "job_2");
    expect(high).toBeTruthy();
    expect(high?.intent.label).toBe("HIGH");
    expect(high?.status).toBe("OPEN");
  });
});