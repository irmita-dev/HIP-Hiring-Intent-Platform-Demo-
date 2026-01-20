import type { JobSnapshot } from "../../../domain/job/JobSnapshot";

export interface JobListRepository {
  list(): Promise<Array<{ jobId: string; snapshot: JobSnapshot }>>;
}