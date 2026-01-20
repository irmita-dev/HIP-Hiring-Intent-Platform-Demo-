import type { JobRepository } from "../../application/jobs/ports/JobRepository";
import type { JobListRepository } from "../../application/jobs/ports/JobListRepository";
import type { JobSnapshot } from "../../domain/job/JobSnapshot";

type StoredJobs = Record<string, JobSnapshot>;

export class LocalStorageJobRepository implements JobRepository, JobListRepository {
  private readonly key: string;

  constructor(storageKey = "hip_jobs") {
    this.key = storageKey;
  }

  public async create(jobId: string, snapshot: JobSnapshot): Promise<void> {
    const all = this.readAll();
    all[jobId] = snapshot;
    this.writeAll(all);
  }

  public async save(jobId: string, snapshot: JobSnapshot): Promise<void> {
    const all = this.readAll();
    all[jobId] = snapshot;
    this.writeAll(all);
  }

  public async getById(jobId: string): Promise<JobSnapshot | null> {
    const all = this.readAll();
    return all[jobId] ?? null;
  }

  public async list(): Promise<Array<{ jobId: string; snapshot: JobSnapshot }>> {
    const all = this.readAll();
    return Object.entries(all).map(([jobId, snapshot]) => ({ jobId, snapshot }));
  }

  private readAll(): StoredJobs {
    const raw = localStorage.getItem(this.key);
    if (!raw) return {};
    return JSON.parse(raw) as StoredJobs;
  }

  private writeAll(jobs: StoredJobs): void {
    localStorage.setItem(this.key, JSON.stringify(jobs));
  }
}