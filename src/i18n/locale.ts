export interface Locale {
  /**
   * When `verbose` option is set to `false`, use this array to do any replacements to make the description more concise
   * For example:
   * return {
      "only in January": "in January",
      "every weekend day": "weekends",
    };
  */
  conciseVerbosityReplacements?(): Record<string, string>;
  setPeriodBeforeTime?(): boolean;
  /**
   * True if the language says the date before the time, as in Hindi "महीने की 1 तारीख को 09:00 AM पर" (word for word:
   * "month's 1 date on 09:00 AM at"). The hours then come before the minutes, a range or start before its step
   * ("Monday through Friday every 2 days"), and at() and atSpace() go after the time.
   */
  dateBeforeTime?(): boolean;
  pm?(): string;
  am?(): string;
  use24HourTimeFormatByDefault(): boolean;
  anErrorOccuredWhenGeneratingTheExpressionD(): string;
  everyMinute(): string;
  everyHour(): string;
  atSpace(): string;
  everyMinuteBetweenX0AndX1(): string;
  at(): string;
  spaceAnd(): string;
  everySecond(): string;
  everyX0Seconds(s?: string): string;
  secondsX0ThroughX1PastTheMinute(): string;
  atX0SecondsPastTheMinute(s?: string): string;
  atX0SecondsPastTheMinuteGt20?(s?: string): string;
  everyX0Minutes(s?: string): string;
  minutesX0ThroughX1PastTheHour(): string;
  atX0MinutesPastTheHour(s?: string): string;
  atX0MinutesPastTheHourGt20?(s?: string): string;
  everyX0Hours(s?: string): string;
  betweenX0AndX1(): string;
  atX0(s?: string): string;
  commaEveryDay(): string;
  commaEveryX0DaysOfTheWeek(s?: string): string;
  commaX0ThroughX1(s?: string): string;
  commaAndX0ThroughX1(s?: string): string;
  commaMonthX0ThroughMonthX1?(): string;
  commaYearX0ThroughYearX1?(): string;
  commaDayX0ThroughDayX1?(): string;
  first(s?: string): string;
  second(s?: string): string;
  third(s?: string): string;
  fourth(s?: string): string;
  fifth(s?: string): string;
  commaOnThe(s?: string, day?: string): string;
  spaceX0OfTheMonth(): string;
  lastDay(): string;
  commaOnTheLastX0OfTheMonth(s?: string): string;
  commaOnlyOnX0(s?: string): string;
  commaAndOnX0(): string;
  commaEveryX0Months(s?: string): string;
  commaOnlyInX0(s?: string): string;
  commaOnlyInMonthX0?(): string;
  commaOnlyInYearX0?(): string;
  commaOnTheLastDayOfTheMonth(): string;
  commaOnTheLastWeekdayOfTheMonth(): string;
  commaDaysBeforeTheLastDayOfTheMonth(s?: string): string;
  commaOnTheWeekdayNearestX0DaysBeforeTheLastDayOfTheMonth?(s?: string): string;
  firstWeekday(): string;
  weekdayNearestDayX0(): string;
  commaOnTheX0OfTheMonth(): string;
  commaDaysBeforeTheX0OfTheMonth?(s?: string): string;
  commaDaysAfterTheX0OfTheMonth?(s?: string): string;
  commaEveryX0Days(s?: string): string;
  commaBetweenDayX0AndX1OfTheMonth(s?: string): string;
  commaOnDayX0OfTheMonth(s?: string): string;
  commaEveryX0Years(s?: string): string;
  commaStartingX0(s?: string): string;
  dayX0?(): string;
  daysOfTheWeek(): string[];
  /** If multiple forms are needed in "%s through %s"
   * @param f 1 for "from", 2 for "through"
   * @return {string[]} days of week
   */
  daysOfTheWeekInCase?(f?: number): string[];
  monthsOfTheYear(): string[];
  /** If multiple forms are needed in "%s through %s"
   * @param f 1 for "from", 2 for "through"
   * @return {string[]} months of year
   */
  monthsOfTheYearInCase?(f?: number): string[];
  atReboot?(): string;
  onTheHour?(): string;
}
