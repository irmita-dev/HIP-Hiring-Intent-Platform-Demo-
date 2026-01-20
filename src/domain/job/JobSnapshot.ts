import type { CloseReason, FrozenReason, JobStatus } from "./Job";

export type JobSnapshot = {
  title: string;
  hiringOwnerEmail: string | null;
  hiringOwnerVerified: boolean;
  budgetMin: number | null;
  budgetMax: number | null;
  decisionDeadlineIso: string | null;
  interviewLimit: number;
  depositCommitted: boolean;

  interviewsUsed: number;
  status: JobStatus;
  frozenReason: FrozenReason | null;

  closeReason: CloseReason | null;
  intentPenalty: number;
};