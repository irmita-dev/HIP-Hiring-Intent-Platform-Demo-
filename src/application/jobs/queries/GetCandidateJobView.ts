import type { JobRepository } from "../ports/JobRepository";
import { DomainError } from "../../../domain/shared/errors";
import { computeIntent } from "./_intent";

export type GetCandidateJobViewRequest = { jobId: string };

export type GetCandidateJobViewResponse = {
  jobId: string;
  title: string;
  intent: { score: number; label: "LOW" | "MEDIUM" | "HIGH" };
  interviews: { used: number; limit: number };
  decisionDeadlineIso: string | null;
  hiringOwner: { verified: boolean };
  commitment: { depositCommitted: boolean };
  frozen: boolean;
  frozenReason: "INTERVIEW_QUOTA_EXCEEDED" | "DECISION_DEADLINE_PASSED" | null;
  status: "OPEN" | "FROZEN" | "HIRED" | "CLOSED";
};

export class GetCandidateJobView {
  private readonly repo: JobRepository;

  constructor(repo: JobRepository) {
    this.repo = repo;
  }

  public async execute(req: GetCandidateJobViewRequest): Promise<GetCandidateJobViewResponse> {
    const snapshot = await this.repo.getById(req.jobId);
    if (!snapshot) throw new DomainError("JOB_NOT_FOUND", "Job not found.");

    return {
      jobId: req.jobId,
      title: snapshot.title,
      intent: computeIntent(snapshot),
      interviews: { used: snapshot.interviewsUsed, limit: snapshot.interviewLimit },
      decisionDeadlineIso: snapshot.decisionDeadlineIso,
      hiringOwner: { verified: snapshot.hiringOwnerVerified },
      commitment: { depositCommitted: snapshot.depositCommitted },
      frozen: snapshot.status === "FROZEN",
      frozenReason: snapshot.frozenReason,
      status: snapshot.status,
    };
  }
}