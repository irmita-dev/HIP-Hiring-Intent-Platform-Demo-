export type HiringIntentLabel = "LOW" | "MEDIUM" | "HIGH";

export type HiringIntentSignals = {
  budgetMin: number | null;
  budgetMax: number | null;
  hiringOwnerEmail: string | null;
  hiringOwnerVerified: boolean;
  decisionDeadline: Date | null;
  interviewLimit: number | null;
  depositCommitted: boolean;
  closurePenalty: number; // 0..100, higher means worse accountability
};

export type HiringIntentResult = {
  score: number; // 0..100
  label: HiringIntentLabel;
};

export class HiringIntentScore {
  public static compute(signals: HiringIntentSignals): HiringIntentResult {
    // I keep scoring deterministic and rule-based because intent must be auditable.
    const raw =
      this.budgetScore(signals) +
      this.ownerScore(signals) +
      this.deadlineScore(signals) +
      this.interviewLimitScore(signals) +
      this.depositScore(signals);

    const penalized = raw - this.clamp(signals.closurePenalty, 0, 100);
    const score = this.clamp(Math.round(penalized), 0, 100);

    return { score, label: this.labelFor(score) };
  }

  private static budgetScore(s: HiringIntentSignals): number {
    const hasRange = typeof s.budgetMin === "number" && typeof s.budgetMax === "number" && s.budgetMin < s.budgetMax;
    return hasRange ? 25 : 0;
  }

  private static ownerScore(s: HiringIntentSignals): number {
    let score = 0;
    if (s.hiringOwnerEmail && s.hiringOwnerEmail.includes("@")) score += 15;
    if (s.hiringOwnerVerified) score += 15;
    return score; // max 30
  }

  private static deadlineScore(s: HiringIntentSignals): number {
    return s.decisionDeadline ? 15 : 0;
  }

  private static interviewLimitScore(s: HiringIntentSignals): number {
    const ok = typeof s.interviewLimit === "number" && s.interviewLimit > 0 && s.interviewLimit <= 10;
    // I reward bounded limits because quota is an explicit anti-pipeline constraint.
    return ok ? 20 : 0;
  }

  private static depositScore(s: HiringIntentSignals): number {
    return s.depositCommitted ? 10 : 0;
  }

  private static labelFor(score: number): HiringIntentLabel {
    if (score >= 70) return "HIGH";
    if (score >= 40) return "MEDIUM";
    return "LOW";
  }

  private static clamp(value: number, min: number, max: number): number {
    return Math.min(max, Math.max(min, value));
  }
}
