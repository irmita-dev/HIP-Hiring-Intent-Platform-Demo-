import { HiringIntentScore } from "../../../domain/scoring/HiringIntentScore";
import type { JobSnapshot } from "../../../domain/job/JobSnapshot";

export type IntentView = {
  score: number;
  label: "LOW" | "MEDIUM" | "HIGH";
};

export function computeIntent(snapshot: JobSnapshot): IntentView {
  const result = HiringIntentScore.compute({
    budgetMin: snapshot.budgetMin,
    budgetMax: snapshot.budgetMax,
    hiringOwnerEmail: snapshot.hiringOwnerEmail,
    hiringOwnerVerified: snapshot.hiringOwnerVerified,
    decisionDeadline: snapshot.decisionDeadlineIso ? new Date(snapshot.decisionDeadlineIso) : null,
    interviewLimit: snapshot.interviewLimit,
    depositCommitted: snapshot.depositCommitted,
    closurePenalty: snapshot.intentPenalty,
  });

  return { score: result.score, label: result.label };
}