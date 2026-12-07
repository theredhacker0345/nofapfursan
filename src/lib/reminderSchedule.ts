/**
 * Timing for the web reminder that runs while the app is open.
 *
 * Browsers cannot schedule a notification for a closed tab, so the best a page
 * can do is arm a timer and keep it alive for as long as it is mounted. This
 * helper decides how long that timer waits: the remainder of the configured
 * interval, or zero when the interval already elapsed while the app was shut.
 */

export const HOUR_MS = 3_600_000;

const clampHours = (intervalHours: number) =>
  Number.isFinite(intervalHours) ? Math.min(24, Math.max(1, Math.round(intervalHours))) : 1;

export function msUntilNextReminder(
  intervalHours: number,
  now: number,
  lastShownAt: number | null,
): number {
  const intervalMs = clampHours(intervalHours) * HOUR_MS;

  // Never shown before (fresh install, cleared storage): wait one full interval.
  if (lastShownAt === null || !Number.isFinite(lastShownAt) || lastShownAt <= 0) {
    return intervalMs;
  }

  const elapsed = now - lastShownAt;
  // A clock that jumped backwards cannot prove time passed; start over.
  if (elapsed < 0) return intervalMs;
  // Overdue (the app was closed through the interval): fire on the next tick.
  if (elapsed >= intervalMs) return 0;
  return intervalMs - elapsed;
}
