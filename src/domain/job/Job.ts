import { DomainError } from "../shared/errors";
import type { Clock } from "../shared/clock/Clock";
import { SystemClock } from "../shared/clock/SystemClock";
import type { JobSnapshot } from "./JobSnapshot";

export type FrozenReason = "INTERVIEW_QUOTA_EXCEEDED" | "DECISION_DEADLINE_PASSED";
export type JobStatus = "OPEN" | "FROZEN" | "HIRED" | "CLOSED";

export type CloseReasonCode =
  | "HIRING_FREEZE"
  | "ROLE_FILLED_INTERNAL"
  | "ROLE_CANCELLED"
  | "NO_DECISION"
  | "BUDGET_NOT_APPROVED";

export type CloseReason = {
  reason: CloseReasonCode;
  details: string;
};

export type CreateJobParams = {
  title: string;
  hiringOwnerEmail: string | null;
  hiringOwnerVerified: boolean;
  budgetMin: number | null;
  budgetMax: number | null;
  decisionDeadline: Date | null;
  interviewLimit: number;
  depositCommitted: boolean;
};

type JobState = {
  interviewsUsed: number;
  status: JobStatus;
  frozenReason: FrozenReason | null;
  closeReason: CloseReason | null;
  intentPenalty: number;
};

type JobDependencies = {
  clock: Clock;
};

export class Job {
  private readonly params: CreateJobParams;
  private readonly deps: JobDependencies;
  private state: JobState;

  private constructor(params: CreateJobParams, deps: JobDependencies) {
    this.params = params;
    this.deps = deps;
    this.state = {
      interviewsUsed: 0,
      status: "OPEN",
      frozenReason: null,
      closeReason: null,
      intentPenalty: 0,
    };
  }

  public static create(params: CreateJobParams, deps?: Partial<JobDependencies>): Job {
    if (params.interviewLimit <= 0) {
      // I block non-positive limits because enforcement must be deterministic and non-negotiable.
      throw new DomainError("INVALID_INTERVIEW_LIMIT", "Interview limit must be a positive integer.");
    }

    const resolvedDeps: JobDependencies = {
      clock: deps?.clock ?? new SystemClock(),
    };

    return new Job(params, resolvedDeps);
  }

  public static fromSnapshot(snapshot: JobSnapshot, deps?: Partial<JobDependencies>): Job {
    const job = Job.create(
      {
        title: snapshot.title,
        hiringOwnerEmail: snapshot.hiringOwnerEmail,
        hiringOwnerVerified: snapshot.hiringOwnerVerified,
        budgetMin: snapshot.budgetMin,
        budgetMax: snapshot.budgetMax,
        decisionDeadline: snapshot.decisionDeadlineIso ? new Date(snapshot.decisionDeadlineIso) : null,
        interviewLimit: snapshot.interviewLimit,
        depositCommitted: snapshot.depositCommitted,
      },
      deps
    );

    // I restore state explicitly because I want persistence to be deterministic.
    job.state = {
      interviewsUsed: snapshot.interviewsUsed,
      status: snapshot.status,
      frozenReason: snapshot.frozenReason,
      closeReason: snapshot.closeReason,
      intentPenalty: snapshot.intentPenalty,
    };

    return job;
  }

  public simulateInterview(): void {
    this.assertOpenForInterviews();

    this.state.interviewsUsed += 1;

    if (this.state.interviewsUsed >= this.params.interviewLimit) {
      // I freeze roles once the quota is reached to prevent endless pipelines.
      this.freeze("INTERVIEW_QUOTA_EXCEEDED");
    }
  }

  public enforceDeadline(): void {
    if (this.state.status !== "OPEN") return;
    if (!this.params.decisionDeadline) return;

    const now = this.deps.clock.now();
    if (now.getTime() > this.params.decisionDeadline.getTime()) {
      // I freeze roles when time is violated because deadlines are a cost, not a suggestion.
      this.freeze("DECISION_DEADLINE_PASSED");
    }
  }

  public markHired(): void {
    this.assertFrozen();

    // I clear frozen state because the outcome is final and no longer requires enforcement.
    this.state.status = "HIRED";
    this.state.frozenReason = null;
  }

  public close(reason: CloseReason): void {
    this.assertFrozen();

    if (!reason.details.trim()) {
      // I require details because accountability must be explicit and reviewable.
      throw new DomainError("INVALID_CLOSE_DETAILS", "Close details must be provided.");
    }

    this.state.status = "CLOSED";
    this.state.closeReason = reason;
    this.state.frozenReason = null;

    // I apply a penalty signal because closing after freezing should reduce future trust.
    this.state.intentPenalty = this.penaltyFor(reason.reason);
  }

  public toSnapshot(): JobSnapshot {
    // I expose a snapshot because persistence must not depend on private state.
    return {
      title: this.params.title,
      hiringOwnerEmail: this.params.hiringOwnerEmail,
      hiringOwnerVerified: this.params.hiringOwnerVerified,
      budgetMin: this.params.budgetMin,
      budgetMax: this.params.budgetMax,
      decisionDeadlineIso: this.params.decisionDeadline ? this.params.decisionDeadline.toISOString() : null,
      interviewLimit: this.params.interviewLimit,
      depositCommitted: this.params.depositCommitted,

      interviewsUsed: this.state.interviewsUsed,
      status: this.state.status,
      frozenReason: this.state.frozenReason,

      closeReason: this.state.closeReason,
      intentPenalty: this.state.intentPenalty,
    };
  }

  public status(): JobStatus {
    return this.state.status;
  }

  public isFrozen(): boolean {
    return this.state.status === "FROZEN";
  }

  public frozenReason(): FrozenReason | null {
    return this.state.frozenReason;
  }

  public closeReason(): CloseReason | null {
    return this.state.closeReason;
  }

  public intentPenalty(): number {
    return this.state.intentPenalty;
  }

  public interviewsUsed(): number {
    return this.state.interviewsUsed;
  }

  public interviewLimit(): number {
    return this.params.interviewLimit;
  }

  private freeze(reason: FrozenReason): void {
    if (this.state.status !== "OPEN") return;

    this.state.status = "FROZEN";
    this.state.frozenReason = reason;
  }

  private assertFrozen(): void {
    if (this.state.status !== "FROZEN") {
      // I reject resolution outside frozen state because outcomes must be tied to enforcement.
      throw new DomainError("JOB_NOT_FROZEN", "This role is not frozen.");
    }
  }

  private assertOpenForInterviews(): void {
    if (this.state.status !== "OPEN") {
      // I prevent interview simulation once enforcement or resolution is in effect.
      throw new DomainError("JOB_NOT_OPEN", "This role is not open for interviews.");
    }
  }

  private penaltyFor(reason: CloseReasonCode): number {
    // I encode penalties as simple, auditable business rules.
    switch (reason) {
      case "NO_DECISION":
        return 25;
      case "HIRING_FREEZE":
        return 10;
      case "BUDGET_NOT_APPROVED":
        return 15;
      case "ROLE_CANCELLED":
        return 15;
      case "ROLE_FILLED_INTERNAL":
        return 8;
      default:
        return 10;
    }
  }
}