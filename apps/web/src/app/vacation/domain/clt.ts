import { DayNumber, addDays, weekday } from '../../calendar/domain/calendar-date';
import { DaysOff } from './days-off';
import { Period } from './planner';

export const CLT_MAX_DAYS = 30; // art. 130
export const CLT_MAX_PERIODS = 3; // art. 134 §1
export const CLT_LONG_PERIOD = 14; // art. 134 §1
export const CLT_SHORT_PERIOD = 5; // art. 134 §1
const CLT_NO_START_DAYS = 2; // art. 134 §3
const CLT_NOTICE_DAYS = 30; // art. 135
const SELLABLE_FRACTION = 3; // art. 143

/** Earliest start once the employer is told today (written notice, art. 135). */
export function cltEarliestStart(today: DayNumber): DayNumber {
  return addDays(today, CLT_NOTICE_DAYS);
}

/** Days actually taken; selling converts a third into cash (abono pecuniário, art. 143). */
export function enjoyedDays(days: number, sellThird: boolean): number {
  return sellThird ? days - Math.floor(days / SELLABLE_FRACTION) : days;
}

/**
 * A workday not in the 2 days before a holiday or the weekly paid rest (art. 134 §3). By default
 * not before any other weekly day off either: many read the unworked Saturday as rest too, more so
 * with 2 rest days a week (EC 141/2026), so Monday to Friday starts Monday to Wednesday.
 * `beforeDayOff` takes the literal reading, where only the paid rest counts.
 */
export function canStartClt(day: DayNumber, daysOff: DaysOff, beforeDayOff = false): boolean {
  if (!daysOff.isWorkday(day)) return false;
  for (let ahead = 1; ahead <= CLT_NO_START_DAYS; ahead++) {
    const next = addDays(day, ahead);
    if (daysOff.isHoliday(next) || daysOff.isRestDay(next)) return false;
    if (!beforeDayOff && daysOff.isWeeklyDayOff(next)) return false;
  }
  return true;
}

/** Weekdays (0 = Sunday) only the literal reading lets a vacation start on: Thursday for Mon–Fri. */
export function literalOnlyStarts(workWeek: readonly number[]): number[] {
  const week = new DaysOff(workWeek, []);
  return [0, 1, 2, 3, 4, 5, 6]
    .filter((day) => canStartClt(day, week, true) && !canStartClt(day, week))
    .map((day) => weekday(day))
    .sort((a, b) => a - b);
}

/**
 * Every allowed CLT period inside [from, to]; days are calendar days, so non-work days inside are
 * spent. No period covers a day of leave: vacation may only touch it.
 */
export function cltCandidates(
  daysOff: DaysOff,
  from: DayNumber,
  to: DayNumber,
  days: number,
  maxPeriods: number,
  beforeDayOff = false,
): Period[] {
  const minLength = maxPeriods === 1 ? days : CLT_SHORT_PERIOD;
  const candidates: Period[] = [];
  for (let start = from; start <= to; start++) {
    if (!canStartClt(start, daysOff, beforeDayOff)) continue;
    let leave = start; // first day of leave from start on, within reach
    while (leave < start + days && !daysOff.isLeave(leave)) leave++;
    for (let length = minLength; length <= days; length++) {
      const end = addDays(start, length - 1);
      if (end > to || end >= leave) break;
      candidates.push({
        start,
        end,
        cost: length,
        offStart: start - daysOff.offBefore(start),
        offEnd: end + daysOff.offAfter(end),
        long: length >= CLT_LONG_PERIOD,
      });
    }
  }
  return candidates;
}
