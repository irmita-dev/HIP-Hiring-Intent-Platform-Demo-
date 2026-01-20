import type { JobSnapshot } from "../../../domain/job/JobSnapshot";

export interface JobRepository {
  create(jobId: string, snapshot: JobSnapshot): Promise<void>;
  getById(jobId: string): Promise<JobSnapshot | null>;
  save(jobId: string, snapshot: JobSnapshot): Promise<void>;
}
