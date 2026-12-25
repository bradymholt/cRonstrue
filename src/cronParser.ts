import RangeValidator from "./rangeValidator";

const DAYS: { [key: string]: number } = { SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6 };

const MONTHS: { [key: string]: number } = {
  JAN: 1,
  FEB: 2,
  MAR: 3,
  APR: 4,
  MAY: 5,
  JUN: 6,
  JUL: 7,
  AUG: 8,
  SEP: 9,
  OCT: 10,
  NOV: 11,
  DEC: 12,
};

const STEP_RANGE_THROUGH: { [index: number]: string } = { 4: "12", 5: "6", 6: "9999" };

/**
 * Parses and normalizes a cron expression
 * @export
 * @class CronParser
 */
export class CronParser {
  expression: string;
  dayOfWeekStartIndexZero: boolean;
  monthStartIndexZero: boolean;
  logicalAndDayFields: boolean;

  constructor(
    expression: string,
    dayOfWeekStartIndexZero: boolean = true,
    monthStartIndexZero: boolean = false,
    logicalAndDayFields: boolean = false,
  ) {
    this.expression = expression;
    this.dayOfWeekStartIndexZero = dayOfWeekStartIndexZero;
    this.monthStartIndexZero = monthStartIndexZero;
    this.logicalAndDayFields = logicalAndDayFields;
  }

  /**
   * Parses and normalizes a cron expression into an array of strings
   * @returns {string[]}
   */
  parse(): string[] {
    let parsed: string[];

    const expression = this.expression ?? "";

    if (expression === "@reboot") {
      // Special handling for @reboot - create a marker array with a special format
      parsed = ["@reboot", "", "", "", "", "", ""];
      return parsed;
    } else if (expression.startsWith("@")) {
      const special = this.parseSpecial(this.expression);
      parsed = this.extractParts(special);
    } else {
      parsed = this.extractParts(this.expression);
    }

    // The day parts as written decide how they are combined (see below). Keep them: normalize() can turn a first item
    // into "*" ("1/1,3" is "*,3", and "1/8" is "*/8"), and a whole part into "*" ("1/1" alone, and "0/1,*" is "*,*",
    // listed once as "*")
    const writtenParts = parsed.slice();
    // "?" is "*" for the day parts (see normalize()), so "?,5" starts with "*" too
    const writtenStartsWithStar = (part: string) => part[0] === "*" || part[0] === "?";

    this.normalize(parsed);
    this.validate(parsed);

    // A list that has "*" as one of its items covers every value ("*,5" is "*"). Collapse it after
    // validation so that the other items are still checked (e.g. "*,99" in the hours part is an error).
    const hasWildcardItem = (part: string) => part.indexOf(",") > -1 && part.split(",").indexOf("*") > -1;

    // Day of month and day of week are combined with AND only when one of them starts with "*" (as in Vixie cron
    // and cronie), otherwise with OR. So "0 0 5,* * MON" runs every day, while "0 0 *,5 * MON" runs on Mondays.
    // With logicalAndDayFields they are always combined with AND, so the other day part stays.
    for (const [part, otherPart] of [
      [3, 5],
      [5, 3],
    ]) {
      const coversEveryValue = parsed[part] == "*" || hasWildcardItem(parsed[part]);
      if (
        !this.logicalAndDayFields &&
        coversEveryValue &&
        !writtenStartsWithStar(writtenParts[part]) &&
        !writtenStartsWithStar(writtenParts[otherPart])
      ) {
        parsed[otherPart] = "*";
      }
    }

    for (let i = 0; i < parsed.length; i++) {
      if (hasWildcardItem(parsed[i])) {
        parsed[i] = "*";
      }
    }

    return parsed;
  }

  parseSpecial(expression: string): string {
    const specialExpressions: { [key: string]: string } = {
      "@yearly": "0 0 1 JAN *",
      "@annually": "0 0 1 JAN *",
      "@monthly": "0 0 1 * *",
      "@weekly": "0 0 * * SUN",
      "@daily": "0 0 * * *",
      "@midnight": "0 0 * * *",
      "@hourly": "0 * * * *",
    };

    const special = specialExpressions[expression];
    if (!special) {
      throw new Error("Unknown special expression.");
    }

    return special;
  }

  protected extractParts(expression: string) {
    if (!this.expression) {
      throw new Error("cron expression is empty");
    }

    // split on one or more spaces
    let parsed: string[] = expression.trim().split(/[ ]+/);

    // sort elements with array of numbers
    for (let i = 0; i < parsed.length; i++) {
      if (parsed[i].includes(",")) {
        const arrayElement = parsed[i]
          .split(",")
          .map((item) => item.trim())
          .filter((item) => item !== "")
          // A range of one value is that value (see normalize()), so that "3,0-0" is sorted like "3,0"
          .map((item) =>
            item.replace(/^(\d+)-(\d+)$/, (range, from, to) => (Number(from) === Number(to) ? from : range)),
          )
          .map((item) => (!isNaN(Number(item)) ? Number(item) : item))
          .filter((item) => item !== null && item !== "");

        if (arrayElement.length === 0) {
          arrayElement.push("*");
        }

        // Keep the order of a list with "*" in it: whether it starts with "*" matters for the day parts (see parse())
        if (arrayElement.indexOf("*") === -1) {
          arrayElement.sort((a, b) => (a !== null && b !== null ? (a as number) - (b as number) : 0));
        }
        parsed[i] = arrayElement.map((item) => (item !== null ? item.toString() : "")).join(",");
      }
    }

    if (parsed.length < 5) {
      throw new Error(
        `Expression has only ${parsed.length} part${parsed.length == 1 ? "" : "s"}. At least 5 parts are required.`,
      );
    } else if (parsed.length == 5) {
      // 5 part cron so shift array past seconds element
      parsed.unshift("");
      parsed.push("");
    } else if (parsed.length == 6) {
      /* We will detect if this 6 part expression has a year specified and if so we will shift the parts and treat the
        first part as a minute part rather than a second part.

        Ways we detect:
          1. Last part has a literal year in it (i.e. 2020, 2020-2030 or 2020/2), which a day of week never has
          2. 3rd or 5th part is specified as "?" (DOM or DOW)
      */
      const isYearWithNoSecondsPart = /\d{4}/.test(parsed[5]) || parsed[4] == "?" || parsed[2] == "?";

      if (isYearWithNoSecondsPart) {
        // year provided; shift parts over by one
        parsed.unshift("");
      } else {
        // seconds provided
        parsed.push("");
      }
    } else if (parsed.length > 7) {
      throw new Error(`Expression has ${parsed.length} parts; too many!`);
    }

    return parsed;
  }

  protected normalize(expressionParts: string[]): void {
    // Special characters are case-insensitive (Quartz upper-cases the whole expression), so "5l" is "5L"
    for (let i = 0; i < expressionParts.length; i++) {
      expressionParts[i] = expressionParts[i].toUpperCase();
    }

    // Convert ? to * for DOM and DOW
    expressionParts[3] = expressionParts[3].replace("?", "*");
    expressionParts[5] = expressionParts[5].replace("?", "*");

    // Convert ? to * for Hour. ? isn't valid for hour position but we can work around it.
    expressionParts[2] = expressionParts[2].replace("?", "*");

    // A leading zero does not change a step, so "1/02" is 1/2. The day of week and year drop it here; the fields below
    // drop every leading zero
    for (const i of [5, 6]) {
      expressionParts[i] = expressionParts[i].replace(/\/0+(?=\d)/g, "/");
    }

    // A leading zero does not change a second, minute, hour, day of month or month, so "00" is 0 and "05" is 5. This
    // also reads a day offset "L-030" as L-30 (as in Quartz) and "15W-02" as 15W-2
    for (let i = 0; i <= 4; i++) {
      expressionParts[i] = expressionParts[i].replace(/(^|\D)0+(?=\d)/g, "$1");
    }

    // A leading zero does not change a day (not a # or / number), so "07" is 7. Drop it before 7 and "0-7" are matched below.
    expressionParts[5] = expressionParts[5].replace(/(^|[^#/\d])0+(?=\d)/g, "$1");

    // A "*/1" item of a list is "*" ("*/1,3" is "*,3", which parse() reads as "*"). So is a step of 1 from the field's
    // first value, which covers every value too: by default "0/1" for seconds, minutes, hours and day of week, "1/1"
    // for the rest (see dayOfWeekStartIndexZero and monthStartIndexZero below). The start is compared as a number, as
    // the day of month and month keep their leading zeros: "01/1" is "1/1"
    const firstValues: { [index: number]: string[] } = {
      0: ["0"],
      1: ["0"],
      2: ["0"],
      3: ["1"],
      4: [this.monthStartIndexZero ? "0" : "1", "JAN"],
      5: [this.dayOfWeekStartIndexZero ? "0" : "1", "SUN"],
      6: ["1"],
    };
    for (let i = 0; i < expressionParts.length; i++) {
      const items = expressionParts[i].split(",");
      expressionParts[i] = items
        .map((item) => {
          const [start, step] = item.split("/");
          const startValue = start.replace(/^0+(?=\d)/, "");
          return item == "*/1" || (items.length > 1 && step == "1" && firstValues[i].indexOf(startValue) > -1)
            ? "*"
            : item;
        })
        .join(",");
    }

    // A step from the field's first value ("0/5" for minutes, "1/5" for DOM) is the same as "*/5"
    const firstValueSteps: { [index: number]: string } = { 0: "0/", 1: "0/", 2: "0/", 3: "1/", 6: "1/" };
    if (!this.monthStartIndexZero) {
      // with monthStartIndexZero, 1/ starts in February so it is not the same as */
      firstValueSteps[4] = "1/";
    }
    for (const index of Object.keys(firstValueSteps).map(Number)) {
      if (expressionParts[index].indexOf(firstValueSteps[index]) == 0) {
        expressionParts[index] = expressionParts[index].replace(firstValueSteps[index], "*/");
      }
    }

    if (this.dayOfWeekStartIndexZero) {
      // 7 is the last day, so a step from it has no later day to step to: "7/2" is Sunday alone, unlike "0/2"
      expressionParts[5] = expressionParts[5].replace(/^7\/[1-9]\d*$/, "7");

      // "0-7" runs from Sunday to Sunday again, i.e. every day. Read it as 0-6 so that 7 => 0 below
      // does not turn it into "0-0" (Sunday through Sunday).
      expressionParts[5] = expressionParts[5]
        .split(",")
        .map((item) => item.replace(/^0-7(?=\/|$)/, "0-6"))
        .join(",");
    }

    // Adjust DOW based on dayOfWeekStartIndexZero option
    // Normalized DOW: 0=Sunday/6=Saturday
    expressionParts[5] = expressionParts[5].replace(/(^\d+)|([^#/\s\d]\d+)/g, (t) => {
      // Skip anything preceeded by # or /. Multi-digit numbers (e.g. "10") are adjusted as a whole
      // so that out-of-range values are caught by validation instead of being partially shifted.
      let dowDigits = t.replace(/\D/, ""); // extract digit part (i.e. if "-2" or ",2", just take 2)
      let dowDigitsAdjusted: string = dowDigits;

      if (this.dayOfWeekStartIndexZero) {
        // "7" also means Sunday so we will convert to "0" to normalize it
        if (dowDigits == "7") {
          dowDigitsAdjusted = "0";
        }
      } else {
        // If dayOfWeekStartIndexZero==false, Sunday is specified as 1 and Saturday is specified as 7.
        // To normalize, we will shift the  DOW number down so that 1 becomes 0, 2 becomes 1, and so on.
        dowDigitsAdjusted = (parseInt(dowDigits) - 1).toString();
      }

      return t.replace(dowDigits, dowDigitsAdjusted);
    });

    // Convert DOW 'L' to '6' (Saturday), also when it is one item of a list ("1,L")
    expressionParts[5] = expressionParts[5]
      .split(",")
      .map((item) => (item == "L" ? "6" : item))
      .join(",");

    // i.e. 15W-2 or 15W+2 (offset from the nearest weekday), or L-3W (the weekday nearest 3 days before the last day)
    const weekdayOffsetRegex = /^(?:\d{1,2}W[+-]\d{1,2}|L-\d{1,2}W)$/;

    if (
      expressionParts[3].indexOf("W") > -1 &&
      (expressionParts[3].indexOf(",") > -1 || /[-+]/.test(expressionParts[3])) &&
      !weekdayOffsetRegex.test(expressionParts[3])
    ) {
      throw new Error(
        "The 'W' character can be specified only when the day-of-month is a single day, not a range or list of days.",
      );
    }

    // Convert DOW SUN-SAT format to 0-6 format
    for (const day in DAYS) {
      expressionParts[5] = expressionParts[5].replace(new RegExp(day, "gi"), DAYS[day].toString());
    }

    // Sunday can be written as both 0 and 7 ("0,7"), which are the same item once normalized; list it once
    expressionParts[5] = expressionParts[5]
      .split(",")
      .filter((item, index, items) => item === "" || items.indexOf(item) === index)
      .join(",");

    // Adjust month based on monthStartIndexZero option
    // Normalized Month: 1=JAN/12=DEC
    expressionParts[4] = expressionParts[4].replace(/(^\d{1,2})|([^#/\s\d]\d{1,2})/g, (t) => {
      // skip anything preceeded by # or /
      const monthDigits = t.replace(/\D/, ""); // extract digit part (i.e. if "-2" or ",2", just take 2)
      let monthDigitsAdjusted = monthDigits;

      if (this.monthStartIndexZero) {
        // if monthStartIndexZero==true, we will shift month number up so that JAN=1 and DEC=12
        monthDigitsAdjusted = (parseInt(monthDigits) + 1).toString();
      }

      return t.replace(monthDigits, monthDigitsAdjusted);
    });

    // Convert JAN-DEC format to 1-12 format
    for (const month in MONTHS) {
      expressionParts[4] = expressionParts[4].replace(new RegExp(month, "gi"), MONTHS[month].toString());
    }

    // A range of one value is that value: "5-5" is 5 and "MON-MON" is Monday. Do this before the duplicates are
    // listed once ("5,5-5" is 5) and before a single hour gets its self-range below
    for (let i = 0; i < expressionParts.length; i++) {
      expressionParts[i] = expressionParts[i]
        .split(",")
        .map((item) => item.replace(/^(\d+)-\1$/, "$1"))
        .join(",");
    }

    // list duplicate items once before the single-item steps below (e.g. hour 1,1 => 1 => 1-1)
    for (let i = 0; i < expressionParts.length; i++) {
      expressionParts[i] = expressionParts[i]
        .split(",")
        .filter((item, index, items) => item === "" || items.indexOf(item) === index)
        .join(",");
    }

    // Convert 0 second to (empty)
    if (expressionParts[0] == "0") {
      expressionParts[0] = "";
    }

    // If time increment or * (every) is specified for seconds or minutes and hours part is single item, make it a "self-range" so
    // the expression can be interpreted as an increment / range.  This will allow us to easily interpret an hour part as 'between' a second or minute duration.
    //     For example:
    //     0-20/3 9 * * * => 0-20/3 9-9 * * * (9 => 9-9) => Every 3 minutes, minutes 0 through 20 past the hour, between 09:00 AM and 09:59 AM
    //     */5 3 * * * => */5 3-3 * * * (3 => 3-3) => Every 5 minutes, between 03:00 AM and 03:59 AM
    const minutesOrSecondsVary = /\*|\//.test(expressionParts[1]) || /\*|\//.test(expressionParts[0]);
    if (!/\*|\-|\,|\//.test(expressionParts[2]) && minutesOrSecondsVary) {
      expressionParts[2] += `-${expressionParts[2]}`;
    }

    // The same goes for each single hour of a list: "*/5 14,18" runs from 14:00 to 14:55 and from 18:00 to 18:55, so read
    // it as "*/5 14-14,18-18" rather than as the times 14:00 and 18:00. A minute range ("0-30 6,8-9") also spans the hour.
    if (expressionParts[2].indexOf(",") > -1 && (minutesOrSecondsVary || /^\d+-\d+$/.test(expressionParts[1]))) {
      expressionParts[2] = expressionParts[2]
        .split(",")
        .map((item) => (/^\d+$/.test(item) ? `${item}-${item}` : item))
        .join(",");
    }

    // Loop through all parts and apply global normalization
    for (let i = 0; i < expressionParts.length; i++) {
      // ignore empty characters around comma
      // if nothing left, set it to *
      if (expressionParts[i].indexOf(",") != -1) {
        expressionParts[i] =
          expressionParts[i]
            .split(",")
            .filter((str) => str !== "")
            .join(",") || "*";
      }
      // convert all '*/1' to '*'
      if (expressionParts[i] == "*/1") {
        expressionParts[i] = "*";
      }

      /* Convert Month,DOW,Year step values with a starting value (i.e. not '*') to range expressions.
         This allows us to reuse the range expression handling for step values.

           For example:
           - month part '3/2' will be converted to '3-12/2' (every 2 months between March and December)
           - DOW part '3/2' will be converted to '3-6/2' (every 2 days between Tuesday and Saturday)

         A step from the last value has no later value to step to, so it is that value alone: month part '12/2' is '12'.
      */

      const stepRangeThrough = STEP_RANGE_THROUGH[i];
      if (stepRangeThrough && expressionParts[i].indexOf("/") > -1 && !/^\*|\-|\,/.test(expressionParts[i])) {
        const [start, step] = expressionParts[i].split("/");
        expressionParts[i] =
          start === stepRangeThrough && /^[1-9]\d*$/.test(step) ? start : `${start}-${stepRangeThrough}/${step}`;
      } else if ((stepRangeThrough || i == 3) && expressionParts[i].indexOf(",") > -1) {
        // An "X/1" item of a list runs from X to the last value, so give it that range: "2/1,6" is "2-12/1,6" and
        // "5/1,*\/10" is "5-31/1,*\/10". Without it a step of 1, which is left out ("every 1 month") or dropped ("every
        // day"), leaves "starting only in February" or "starting on day 5 of the month and on day 8" with no step. A
        // whole month, day of week or year "X/1" part gets its range above. A whole day of month part does not, as day
        // of month has no STEP_RANGE_THROUGH entry ("5/2" stays "every 2 days in a month, starting on day 5 of the
        // month"), and a whole "5/1" reads "starting on day 5 of the month". An item that starts on the last value
        // ("31/1", "12/1") is left as it is, so it does not become a range of one value. A "0/1" day is left as it is
        // too: one written as "0/1" is already "*" (see above), so here it comes from "7/1", which is Sunday alone.
        const rangeThrough = stepRangeThrough || "31";
        expressionParts[i] = expressionParts[i]
          .split(",")
          .map((item) =>
            /^[1-9]\d*\/1$/.test(item) && parseInt(item) < parseInt(rangeThrough)
              ? item.replace("/", `-${rangeThrough}/`)
              : item,
          )
          .join(",");
      }
    }
  }

  protected validate(parsed: string[]) {
    const standardCronPartCharacters = "0-9,\\-*\/";
    this.validateOnlyExpectedCharactersFound(parsed[0], standardCronPartCharacters);
    this.validateOnlyExpectedCharactersFound(parsed[1], standardCronPartCharacters);
    this.validateOnlyExpectedCharactersFound(parsed[2], standardCronPartCharacters);
    // DOM
    this.validateOnlyExpectedCharactersFound(parsed[3].replace(/^(\d{1,2}W)[+-]\d{1,2}$/, "$1"), "0-9,\\-*\/LW");
    this.validateOnlyExpectedCharactersFound(parsed[4], standardCronPartCharacters);
    // DOW
    this.validateOnlyExpectedCharactersFound(parsed[5], "0-9,\\-*\/L#");
    this.validateOnlyExpectedCharactersFound(parsed[6], standardCronPartCharacters);

    this.validateAnyRanges(parsed);
  }

  protected validateAnyRanges(parsed: string[]) {
    parsed.forEach((part) => RangeValidator.stepRange(part));
    RangeValidator.secondRange(parsed[0]);
    RangeValidator.minuteRange(parsed[1]);
    RangeValidator.hourRange(parsed[2]);
    RangeValidator.dayOfMonthRange(parsed[3]);
    RangeValidator.monthRange(parsed[4], this.monthStartIndexZero);
    RangeValidator.dayOfWeekRange(parsed[5], this.dayOfWeekStartIndexZero);
  }

  protected validateOnlyExpectedCharactersFound(cronPart: string, allowedCharsExpression: string) {
    let invalidChars = cronPart.match(new RegExp(`[^${allowedCharsExpression}]+`, "gi"));
    if (invalidChars && invalidChars.length) {
      throw new Error(`Expression contains invalid values: '${invalidChars.toString()}'`);
    }
  }
}
