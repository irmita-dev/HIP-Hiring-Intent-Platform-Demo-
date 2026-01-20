import { Job } from "../../../domain/job/Job";
import { DomainError } from "../../../domain/shared/errors";
import type { JobSnapshot } from "../../../domain/job/JobSnapshot";
import type { JobRepository } from "../ports/JobRepository";

export type SimulateInterviewRequest = { jobId: string };

export type SimulateInterviewResponse = Pick<
  JobSnapshot,
  "status" | "frozenReason" | "interviewsUsed" | "interviewLimit" | "intentPenalty" | "closeReason"
>;

export class SimulateInterview {
  private readonly repo: JobRepository;

  constructor(repo: JobRepository) {
    this.repo = repo;
  }

  public async execute(req: SimulateInterviewRequest): Promise<SimulateInterviewResponse> {
    const snapshot = await this.repo.getById(req.jobId);
    if (!snapshot) throw new DomainError("JOB_NOT_FOUND", "Job not found.");

    const job = Job.fromSnapshot(snapshot);
    job.simulateInterview();

    const updated = job.toSnapshot();
    await this.repo.save(req.jobId, updated);

    return {
      status: updated.status,
      frozenReason: updated.frozenReason,
      interviewsUsed: updated.interviewsUsed,
      interviewLimit: updated.interviewLimit,
      intentPenalty: updated.intentPenalty,
      closeReason: updated.closeReason,
    };
  }
}