import type { JobListRepository } from "../ports/JobListRepository";
import { computeIntent } from "./_intent";

export type JobListItem = {
  jobId: string;
  title: string;
  status: "OPEN" | "FROZEN" | "HIRED" | "CLOSED";
  intent: { score: number; label: "LOW" | "MEDIUM" | "HIGH" };
};

export type GetJobListResponse = { items: JobListItem[] };

export class GetJobList {
  private readonly repo: JobListRepository;

  constructor(repo: JobListRepository) {
    this.repo = repo;
  }

  public async execute(): Promise<GetJobListResponse> {
    const rows = await this.repo.list();

    const items = rows.map(({ jobId, snapshot }) => ({
      jobId,
      title: snapshot.title,
      status: snapshot.status,
      intent: computeIntent(snapshot),
    }));

    return { items };
  }
}