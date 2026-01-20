import { LocalStorageJobRepository } from "../../infrastructure/persistence/LocalStorageJobRepository";

import { CreateJob } from "../../application/jobs/commands/CreateJob";
import { SimulateInterview } from "../../application/jobs/commands/SimulateInterview";
import { ResolveFrozenJob } from "../../application/jobs/commands/ResolveFrozenJob";

import { GetJobList } from "../../application/jobs/queries/GetJobList";
import { GetJobById } from "../../application/jobs/queries/GetJobById";
import { GetCandidateJobView } from "../../application/jobs/queries/GetCandidateJobView";
import type { JobSnapshot } from "../../domain/job/JobSnapshot";

const storageKey = "hip_jobs";
const repo = new LocalStorageJobRepository(storageKey);

export const jobsService = {
  createJob: new CreateJob(repo),
  simulateInterview: new SimulateInterview(repo),
  resolveFrozenJob: new ResolveFrozenJob(repo),

  getJobList: new GetJobList(repo),
  getJobById: new GetJobById(repo),
  getCandidateJobView: new GetCandidateJobView(repo),

  reset: () => {
    // I clear demo data because the reset page must restore a predictable baseline.
    localStorage.removeItem(storageKey);
  },

  seedDemo: async () => {
    // I seed roles as snapshots because the demo must load instantly and predictably.
    const nowPlusDays = (days: number) => new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();

    const low: JobSnapshot = {
      title: "Junior Frontend Engineer (low intent)",
      hiringOwnerEmail: null,
      hiringOwnerVerified: false,
      budgetMin: null,
      budgetMax: null,
      decisionDeadlineIso: null,
      interviewLimit: 3,
      depositCommitted: false,
      interviewsUsed: 0,
      status: "OPEN",
      frozenReason: null,
      closeReason: null,
      intentPenalty: 0,
    };

    const medium: JobSnapshot = {
      title: "Backend Engineer (medium intent)",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: false,
      budgetMin: 5000,
      budgetMax: 8000,
      decisionDeadlineIso: nowPlusDays(10),
      interviewLimit: 4,
      depositCommitted: false,
      interviewsUsed: 1,
      status: "OPEN",
      frozenReason: null,
      closeReason: null,
      intentPenalty: 0,
    };

    const highFrozen: JobSnapshot = {
      title: "Senior Full-stack Engineer (high intent, frozen)",
      hiringOwnerEmail: "owner@acme.com",
      hiringOwnerVerified: true,
      budgetMin: 6000,
      budgetMax: 9500,
      decisionDeadlineIso: nowPlusDays(7),
      interviewLimit: 2,
      depositCommitted: true,
      interviewsUsed: 2,
      status: "FROZEN",
      frozenReason: "INTERVIEW_QUOTA_EXCEEDED",
      closeReason: null,
      intentPenalty: 0,
    };

    await repo.create("job_low", low);
    await repo.create("job_medium", medium);
    await repo.create("job_high_frozen", highFrozen);
  },
};