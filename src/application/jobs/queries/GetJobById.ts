import type { JobRepository } from "../ports/JobRepository";
import { DomainError } from "../../../domain/shared/errors";
import { computeIntent } from "./_intent";

export type GetJobByIdRequest = { jobId: string };

export type GetJobByIdResponse = {
  jobId: string;
  title: string;
  status: "OPEN" | "FROZEN" | "HIRED" | "CLOSED";
  frozenReason: "INTERVIEW_QUOTA_EXCEEDED" | "DECISION_DEADLINE_PASSED" | null;
  intent: { score: number; label: "LOW" | "MEDIUM" | "HIGH" };
  interviews: { used: number; limit: number };
  decisionDeadlineIso: string | null;
  hiringOwner: { email: string | null; verified: boolean };
  commitment: { depositCommitted: boolean };
  closeReason: { reason: string; details: string } | null;
  intentPenalty: number;
};

export class GetJobById {
  private readonly repo: JobRepository;

  constructor(repo: JobRepository) {
    this.repo = repo;
  }

  public async execute(req: GetJobByIdRequest): Promise<GetJobByIdResponse> {
    const snapshot = await this.repo.getById(req.jobId);
    if (!snapshot) throw new DomainError("JOB_NOT_FOUND", "Job not found.");

    return {
      jobId: req.jobId,
      title: snapshot.title,
      status: snapshot.status,
      frozenReason: snapshot.frozenReason,
      intent: computeIntent(snapshot),
      interviews: { used: snapshot.interviewsUsed, limit: snapshot.interviewLimit },
      decisionDeadlineIso: snapshot.decisionDeadlineIso,
      hiringOwner: { email: snapshot.hiringOwnerEmail, verified: snapshot.hiringOwnerVerified },
      commitment: { depositCommitted: snapshot.depositCommitted },
      closeReason: snapshot.closeReason,
      intentPenalty: snapshot.intentPenalty,
    };
  }
}