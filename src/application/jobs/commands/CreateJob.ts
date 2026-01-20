import { Job } from "../../../domain/job/Job";
import type { JobRepository } from "../ports/JobRepository";

export type CreateJobRequest = {
  title: string;
  hiringOwnerEmail: string | null;
  hiringOwnerVerified: boolean;
  budgetMin: number | null;
  budgetMax: number | null;
  decisionDeadlineIso: string | null;
  interviewLimit: number;
  depositCommitted: boolean;
};

export type CreateJobResponse = {
  jobId: string;
};

export class CreateJob {
  private readonly repo: JobRepository;

  constructor(repo: JobRepository) {
    this.repo = repo;
  }

  public async execute(req: CreateJobRequest): Promise<CreateJobResponse> {
    const jobId = this.newJobId();

    const job = Job.create({
      title: req.title,
      hiringOwnerEmail: req.hiringOwnerEmail,
      hiringOwnerVerified: req.hiringOwnerVerified,
      budgetMin: req.budgetMin,
      budgetMax: req.budgetMax,
      decisionDeadline: req.decisionDeadlineIso ? new Date(req.decisionDeadlineIso) : null,
      interviewLimit: req.interviewLimit,
      depositCommitted: req.depositCommitted,
    });

    await this.repo.create(jobId, job.toSnapshot());
    return { jobId };
  }

  private newJobId(): string {
    // I generate readable IDs because shareable demo URLs must look clean.
    return `job_${Math.random().toString(16).slice(2, 10)}`;
  }
}