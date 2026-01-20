import type { Clock } from "./Clock";

export class FakeClock implements Clock {
  private current: Date;

  constructor(initial: Date) {
    this.current = initial;
  }

  public now(): Date {
    return new Date(this.current);
  }

  public set(date: Date): void {
    // I allow time travel in tests because deadline enforcement must be deterministic.
    this.current = date;
  }
}
