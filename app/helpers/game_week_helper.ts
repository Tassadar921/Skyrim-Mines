import { DateTime } from 'luxon';

/** Original, hard-coded start of week 1 — also the earliest date an admin can move week 1 to. */
export const DEFAULT_GAME_WEEK_ONE_START = DateTime.fromObject({ year: 2026, month: 7, day: 27 }, { zone: 'utc' });

/** Timezone in which the game week rolls over (Monday 00:00 local time). */
export const GAME_TIMEZONE = 'Europe/Paris';

let weekOneStart = DEFAULT_GAME_WEEK_ONE_START;

/**
 * Overrides the in-memory start-of-week-1 date, used by the admin-configurable setting. Pass null to reset to the default.
 * The date is taken as a calendar day: a DATE column comes back as local midnight, which converted to UTC on a server
 * running Europe/Paris time would land on the previous day (weeks then ran Sunday -> Saturday). It is also aligned
 * on the Monday of its week, as game weeks always run Monday -> Sunday.
 */
export function setWeekOneStart(date: DateTime | null): void {
    weekOneStart = date ? DateTime.fromISO(date.toISODate()!, { zone: 'utc' }).startOf('week') : DEFAULT_GAME_WEEK_ONE_START;
}

export function getWeekOneStart(): DateTime {
    return weekOneStart;
}

export function getWeekNumber(date: DateTime): number {
    // Take the calendar day as seen in GAME_TIMEZONE, then anchor it at UTC midnight to compare with weekOneStart.
    const day = DateTime.fromISO(date.setZone(GAME_TIMEZONE).toISODate()!, { zone: 'utc' });
    const diffDays = Math.floor(day.diff(weekOneStart, 'days').days);

    return Math.floor(diffDays / 7) + 1;
}

export function getWeekRange(weekNumber: number): { start: DateTime; end: DateTime } {
    const start = weekOneStart.plus({ weeks: weekNumber - 1 });

    return { start, end: start.plus({ days: 6 }).endOf('day') };
}
