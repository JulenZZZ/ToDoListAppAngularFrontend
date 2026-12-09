/** Tasks completed in one week, which starts on Monday ("YYYY-MM-DD"). */
export interface WeekCount {
  start: string;
  count: number;
}

/** What the user has completed over time, as the API counts it. */
export interface CompletionStats {
  totalCompleted: number;
  /** Days in a row with something completed, up to today (or yesterday, while today is not over). */
  currentStreak: number;
  longestStreak: number;
  /** The last weeks, the current one last. */
  weeks: WeekCount[];
}
