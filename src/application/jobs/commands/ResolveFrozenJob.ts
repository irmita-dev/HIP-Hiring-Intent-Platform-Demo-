import { Job } from "../../../domain/job/Job";
import { DomainError } from "../../../domain/shared/errors";
import type { CloseReasonCode } from "../../../domain/job/Job";
import type { JobSnapshot } from "../../../domain/job/JobSnapshot";
import type { JobRepository } from "../ports/JobRepository";

export type ResolveOutcome =
  | { type: "HIRED" }
  | { type: "CLOSED"; reason: CloseReasonCode; details: string };

export type ResolveFrozenJobRequest = { jobId: string; outcome: ResolveOutcome };

export type ResolveFrozenJobResponse = Pick<JobSnapshot, "status" | "intentPenalty" | "closeReason" | "frozenReason">;

export class ResolveFrozenJob {
  private readonly repo: JobRepository;

  constructor(repo: JobRepository) {
    this.repo = repo;
  }

  public async execute(req: ResolveFrozenJobRequest): Promise<ResolveFrozenJobResponse> {
    const snapshot = await this.repo.getById(req.jobId);
    if (!snapshot) throw new DomainError("JOB_NOT_FOUND", "Job not found.");

    const job = Job.fromSnapshot(snapshot);
    if (!job.isFrozen()) {
      throw new DomainError("JOB_NOT_FROZEN", "This role must be frozen before it can be resolved.");
    }

    if (req.outcome.type === "HIRED") job.markHired();
    else job.close({ reason: req.outcome.reason, details: req.outcome.details });

    const updated = job.toSnapshot();
    await this.repo.save(req.jobId, updated);

    return {
      status: updated.status,
      intentPenalty: updated.intentPenalty,
      closeReason: updated.closeReason,
      frozenReason: updated.frozenReason,
    };
  }
}