import { DayNumber, weekday } from '../../calendar/domain/calendar-date';

const SUNDAY = 0;
export const MON_FRI: readonly number[] = [1, 2, 3, 4, 5];
export const MON_SAT: readonly number[] = [1, 2, 3, 4, 5, 6];

/**
 * Which days someone works, given their work week (0 = Sunday), the holidays they get off and the
 * days of leave already scheduled (licença, luto): off, but not holidays, and no vacation over them.
 */
export class DaysOff {
  private readonly workdays: ReadonlySet<number>;
  private readonly holidays: ReadonlySet<DayNumber>;
  private readonly leave: ReadonlySet<DayNumber>;

  constructor(
    workWeek: readonly number[],
    holidays: Iterable<DayNumber>,
    leave: Iterable<DayNumber> = [],
  ) {
    this.workdays = new Set(workWeek);
    this.holidays = new Set(holidays);
    this.leave = new Set(leave);
  }

  isWorkday(day: DayNumber): boolean {
    return this.workdays.has(weekday(day)) && !this.holidays.has(day) && !this.leave.has(day);
  }

  /** Outside the work week, like Saturday for Monday to Friday. */
  isWeeklyDayOff(day: DayNumber): boolean {
    return !this.workdays.has(weekday(day));
  }

  isHoliday(day: DayNumber): boolean {
    return this.holidays.has(day);
  }

  isLeave(day: DayNumber): boolean {
    return this.leave.has(day);
  }

  /**
   * Weekly paid rest: Sunday when it is off (the law's preference). When Sundays are worked, the
   * last day of each run of days off: resting Monday and Tuesday, Tuesday is the paid rest and
   * Monday the extra day.
   */
  isRestDay(day: DayNumber): boolean {
    const dayOfWeek = weekday(day);
    if (!this.workdays.has(SUNDAY)) return dayOfWeek === SUNDAY;
    return !this.workdays.has(dayOfWeek) && this.workdays.has((dayOfWeek + 1) % 7);
  }

  /** Consecutive days off right before `day`. */
  offBefore(day: DayNumber): number {
    let count = 0;
    while (!this.isWorkday(day - count - 1)) count++;
    return count;
  }

  /** Consecutive days off right after `day`. */
  offAfter(day: DayNumber): number {
    let count = 0;
    while (!this.isWorkday(day + count + 1)) count++;
    return count;
  }
}
