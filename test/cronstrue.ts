import "mocha";
import { assert } from "chai";
import cronstrue from "../src/cronstrue";

describe("Cronstrue", function () {
  describe("every", function () {
    it("* * * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every second");
    });

    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute");
    });

    it("0 * * * * (verbose)", function () {
      assert.equal(cronstrue.toString("0 * * * *", { verbose: true }), "Every hour, every day");
    });

    it("* * * * * (verbose)", function () {
      assert.equal(cronstrue.toString("* * * * *", { verbose: true }), "Every minute, every hour, every day");
    });

    it("*/1 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute");
    });

    it("*/5 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every 5 minutes");
    });

    it("0 0/1 * * * ?", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute");
    });

    it("0 0 * * * ?", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour");
    });

    it("0 0 0/1 * * ?", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour");
    });

    it("* * * 3 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, only in March");
    });

    it("* * * 3,6 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, only in March and June");
    });

    it("* * * * * * 2013", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every second, only in 2013");
    });

    it("* * * * * 2013", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, only in 2013");
    });

    it("* * * * * 2013,2014", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, only in 2013 and 2014");
    });

    it("*,5 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute");
    });

    it("0 *,5 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour");
    });

    it("*/5 9,* * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every 5 minutes");
    });

    it("0 0 *,15 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 * *,3 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 * * MON,*", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 12 ? * * 2030,*", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 PM");
    });

    it("0 0 *,5 * MON", function () {
      // day of month starts with *, so it is combined with day of week using AND
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, only on Monday");
    });

    it("0 0 5,* * MON", function () {
      // neither day part starts with *, so they are combined using OR, and "5,*" matches every day
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 10,5,* * MON", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 5 * *,MON", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, on day 5 of the month");
    });

    it("0 0 5 * MON,*", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 */1,3 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour");
    });

    it("0 0 * * */1,3", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 * 3,*/1 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 3,*/1 * MON", function () {
      // "3,*/1" does not start with *, so the day parts are combined using OR, and "*/1" matches every day
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 1/1,3 * MON", function () {
      // "1/1,3" does not start with *, so the day parts are combined using OR, and "1/1" matches every day
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 01/1,3 * MON", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 1/1 * MON", function () {
      // "1/1" does not start with * either, so it is combined using OR too
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 */1 * MON", function () {
      // "*/1" starts with *, so the day parts are combined using AND
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, only on Monday");
    });

    it("0 0 1/1 * MON with logicalAndDayFields", function () {
      assert.equal(cronstrue.toString("0 0 1/1 * MON", { logicalAndDayFields: true }), "At 12:00 AM, only on Monday");
    });

    it("0 0 15 * 0/1,*", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 15 * 0/1,3", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("15,29 * 1/8,3-5,*,5/14 */3 2", function () {
      // "1/8,3-5,*,5/14" does not start with *, so the day parts are combined using OR (it is not read as "*/8,...")
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 15 and 29 minutes past the hour, every 3 months",
      );
    });

    it("0 0 1/8 * 3,*", function () {
      // "1/8" does not start with * either, so "3,*" (every day) is enough
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 */5 * 3,0/1", function () {
      // "*/5" starts with *, so the day parts are combined using AND
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, every 5 days in a month");
    });

    it("0 0 ?,5 * MON", function () {
      // "?" is "*" for a day part, so the day parts are combined using AND
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, only on Monday");
    });

    it("0 0 * * 3,0/1", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 * * SUN/1,3", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 * * 00/1,3", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 * 1/1,3 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 * 01/1,3 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 * JAN/1,3 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0/1,5 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute");
    });

    it("0 0/1,5 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour");
    });

    it("0/1,5 * * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every second");
    });

    it("0 0 0 * * * 1/1,2026", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("0 0 * * 4,1/1", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { dayOfWeekStartIndexZero: false }), "At 12:00 AM");
    });

    it("0 0 * 0/1,3 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { monthStartIndexZero: true }), "At 12:00 AM");
    });

    it("0 0 * 00/1,3 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { monthStartIndexZero: true }), "At 12:00 AM");
    });

    it("0 0 1/1,3 * MON with logicalAndDayFields", function () {
      assert.equal(cronstrue.toString("0 0 1/1,3 * MON", { logicalAndDayFields: true }), "At 12:00 AM, only on Monday");
    });

    it("0 0 5,* * MON with logicalAndDayFields", function () {
      assert.equal(cronstrue.toString("0 0 5,* * MON", { logicalAndDayFields: true }), "At 12:00 AM, only on Monday");
    });

    it("0 0 15 * 3,0/1 with logicalAndDayFields", function () {
      assert.equal(
        cronstrue.toString("0 0 15 * 3,0/1", { logicalAndDayFields: true }),
        "At 12:00 AM, on day 15 of the month",
      );
    });

    it("0 0 ? 2/1,6 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, February through December and only in June",
      );
    });

    it("0 0 ? FEB/1,JUN *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, February through December and only in June",
      );
    });

    it("0 0 5/1,8 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, between day 5 and 31 of the month and on day 8 of the month",
      );
    });

    it("0 0 15 * 2/1,4", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on day 15 of the month, and Tuesday through Saturday and on Thursday",
      );
    });

    it("0 0 ? * 2/1,5", function () {
      // with dayOfWeekStartIndexZero false, "2/1" runs from Monday (2) to Saturday (7)
      assert.equal(
        cronstrue.toString(this.test?.title as string, { dayOfWeekStartIndexZero: false }),
        "At 12:00 AM, Monday through Saturday and only on Thursday",
      );
    });

    it("0 0 15 * 2-4/1,5", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on day 15 of the month, and Tuesday through Thursday and on Friday",
      );
    });

    it("0 0 31/1 * 2/1,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, starting on day 31 of the month, and Tuesday through Saturday and on the last Friday of the month",
      );
    });

    it("0 0 0 * * * 2027/1,2026", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, every 1 year, 2027 through 9999 and only in 2026",
      );
    });

    it("0 0 * * 3,7/1", function () {
      // "7/1" runs on Sunday only (7 is the last day), unlike "0/1"
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, only on Wednesday and starting only on Sunday",
      );
    });

    // An "X/1" item that starts on the field's last value is that value alone, so it is not made a range of one value
    it("0 0 31/1,5 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, starting on day 31 of the month and on day 5 of the month",
      );
    });

    it("0 0 ? 12/1,5 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, starting only in December and only in May",
      );
    });

    it("0 0 ? * 6/1,2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, starting only on Saturday and only on Tuesday",
      );
    });

    it("0 0 ? * 7/1,2", function () {
      // with dayOfWeekStartIndexZero false, 7 is Saturday, the last day
      assert.equal(
        cronstrue.toString(this.test?.title as string, { dayOfWeekStartIndexZero: false }),
        "At 12:00 AM, starting only on Saturday and only on Monday",
      );
    });

    it("0 0 0 * * * 9999/1,2026", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, every 1 year, starting only in 9999 and only in 2026",
      );
    });
  });

  describe("interval", function () {
    it("*/45 * * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every 45 seconds");
    });

    it("*/5 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every 5 minutes");
    });

    it("*/10 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every 10 minutes");
    });

    it("0 */5 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every 5 minutes");
    });

    it("0 9-17 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour, between 09:00 AM and 05:00 PM");
    });

    // A leading zero does not change a time value: "00" is 0, as "05" is 5
    it("00 9-17 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour, between 09:00 AM and 05:00 PM");
    });

    it("00 */2 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "On the hour, every 2 hours");
    });

    it("00 30 9 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:30 AM");
    });

    it("0 05/15 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 15 minutes, starting at 5 minutes past the hour",
      );
    });

    it("0 * ? * 2/1 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour, Tuesday through Saturday");
    });

    it("0 * ? * 1/1", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour, Monday through Saturday");
    });

    it("0 * ? * 2/1", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour, Tuesday through Saturday");
    });

    it("0 52 13 ? * 3/1", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 01:52 PM, Wednesday through Saturday");
    });
  });

  describe("ranges", function () {
    it("0 23 ? * MON-FRI", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 11:00 PM, Monday through Friday");
    });

    it("30 11 * * 1-5", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 11:30 AM, Monday through Friday");
    });

    it("0-10 11 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute between 11:00 AM and 11:10 AM");
    });

    it("50-10 11 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Minutes 50 through 10 past the hour, at 11:00 AM");
    });

    it("23 12 * Jan-Mar *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, January through March");
    });

    it("23 12 * JAN-FEB *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, January through February");
    });

    it("1 1,3-4 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 1 minute past the hour, at 01:00 AM and 03:00 AM through 04:59 AM",
      );
    });

    it("* 0 */4 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every second, on the hour, every 4 hours");
    });

    it("*/10 0 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every 10 seconds, on the hour");
    });

    it("* 0 0 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every second, on the hour, between 12:00 AM and 12:00 AM",
      );
    });

    it("* 0 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, between 12:00 AM and 12:59 AM");
    });

    it("* 0 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every second, on the hour");
    });
  });

  describe("at", function () {
    it("30 11 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { use24HourTimeFormat: true }), "At 11:30");
    });

    it("31 10 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { use24HourTimeFormat: true }), "At 10:31");
    });

    it("29 10 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 10:29 AM");
    });

    it("30 10 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 10:30 AM");
    });

    it("31 10 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 10:31 AM");
    });

    it("29 10 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 10:29 AM");
    });

    it("30 10 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 10:30 AM");
    });

    it("30 11 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 11:30 AM");
    });

    it("30 3 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 03:30 AM");
    });

    it("30 10 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { trimHoursLeadingZero: true }), "At 10:30 AM");
    });

    it("31 10 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { trimHoursLeadingZero: true, use24HourTimeFormat: true }),
        "At 10:31",
      );
    });

    it("29 9 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { trimHoursLeadingZero: true }), "At 9:29 AM");
    });

    it("30 9 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { trimHoursLeadingZero: true, use24HourTimeFormat: true }),
        "At 9:30",
      );
    });

    it("0 0 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { trimHoursLeadingZero: true, use24HourTimeFormat: true }),
        "At 0:00",
      );
    });

    it("10 11 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { verbose: true }), "At 11:10 AM, every day");
    });

    it("30 22 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { use24HourTimeFormat: true }), "At 22:30");
    });

    it("5 1 * * 1", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 01:05 AM, only on Monday");
    });

    it("5 23 * * 1", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 11:05 PM, only on Monday");
    });

    it("30 11 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 11:30 AM");
    });

    it("23 12 * * SUN", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, only on Sunday");
    });

    it("30 02 14 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 02:02:30 PM");
    });

    it("0 0 6 1/1 * ?", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 06:00 AM");
    });

    it("0 5 0/1 * * ?", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 5 minutes past the hour");
    });

    it("46 9 * * 1", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:46 AM, only on Monday");
    });

    it("46 9 * * 7", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 09:46 AM, only on Sunday",
        "7 should mean Sunday",
      );
    });

    it("46 9 * * 0,7", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:46 AM, only on Sunday");
    });

    it("46 9 * * 0,1,7", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:46 AM, only on Sunday and Monday");
    });

    it("46 9 * * 0-7", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:46 AM, Sunday through Saturday");
    });

    it("46 9 * * 0-7/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 09:46 AM, every 2 days of the week, Sunday through Saturday",
      );
    });

    // A leading zero does not change the day: "07" is 7 (Sunday), as "01" is 1 (Monday)
    it("46 9 * * 07", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:46 AM, only on Sunday");
    });

    it("46 9 * * 05-07", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:46 AM, Friday through Sunday");
    });

    it("46 9 * * 00-07", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:46 AM, Sunday through Saturday");
    });

    it("46 9 * * 07#2", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:46 AM, on the second Sunday of the month");
    });

    // Nor does it change a step: "1/02" is 1/2
    it("46 9 * * 1/02", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 09:46 AM, every 2 days of the week, Monday through Saturday",
      );
    });

    // A range of one value is that value: "5-5" is 5
    it("5-5 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 5 minutes past the hour");
    });

    it("0 9-9 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:00 AM");
    });

    it("0 0 5-5 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, on day 5 of the month");
    });

    it("0 0 1 6-6 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, on day 1 of the month, only in June");
    });

    it("0 0 * * MON-MON", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, only on Monday");
    });

    it("0 0 * * 7-7", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, only on Sunday");
    });

    // A step does not change it: the range has no second value to step to
    it("5-5/2 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 5 minutes past the hour");
    });

    it("5-5/2,10 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 5 and 10 minutes past the hour");
    });

    // It is sorted in the list like the plain value
    it("10,5-5/2 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 5 and 10 minutes past the hour");
    });

    it("10,5-5/02 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 5 and 10 minutes past the hour");
    });

    it("0 9 5-5/2,1 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:00 AM, on day 1 and 5 of the month");
    });

    it("0 9-9/3 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 09:00 AM");
    });

    it("0 0 5-5/2 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, on day 5 of the month");
    });

    it("0 0 * 3-3/2 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, only in March");
    });

    it("0 0 * * MON-MON/2", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, only on Monday");
    });

    // A range of two values keeps its step
    it("5-6/2 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 2 minutes, minutes 5 through 6 past the hour",
      );
    });

    it("5-5/0 * * * *", function () {
      assert.throws(function () {
        cronstrue.toString("5-5/0 * * * *");
      }, /step value must be greater than 0/);
    });

    it("0 0 * * 1-1,3", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, only on Monday and Wednesday");
    });

    it("30,5-5 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 5 and 30 minutes past the hour");
    });

    // A single hour still spans its minutes when they vary
    it("*/5 9-9 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every 5 minutes, between 09:00 AM and 09:59 AM");
    });

    it("23 12 15 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, on day 15 of the month");
    });

    // A leading zero does not change a day of month or month: "05" is 5, as "15" is 15, and "1/01" is 1/1
    it("23 12 05 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, on day 5 of the month");
    });

    it("23 12 01-05 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, between day 1 and 5 of the month");
    });

    it("23 12 05/3 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:23 PM, every 3 days in a month, starting on day 5 of the month",
      );
    });

    it("23 12 01/5 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, every 5 days in a month");
    });

    it("23 12 1/01 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM");
    });

    it("23 12 * 01/2 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, every 2 months");
    });

    it("23 12 * 1/02 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, every 2 months");
    });

    it("23 12 * * * 2020/02", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, every 2 years, 2020 through 9999");
    });

    it("23 12 * JAN *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, only in January");
    });

    it("23 12 ? JAN *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, only in January");
    });

    it("23 12 * 1,JAN *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, only in January");
    });

    it("23 12 * JAN,FEB,JAN *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, only in January and February");
    });

    it("23 12 1,1 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, on day 1 of the month");
    });

    it("30 14,14,16 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 02:30 PM and 04:30 PM");
    });

    it("1,1 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 1 minute past the hour");
    });

    it("* 1,1 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), cronstrue.toString("* 1 * * *"));
    });

    it("0 7 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 07:00 AM", "trailing space");
    });

    it("30 14,16 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 02:30 PM and 04:30 PM");
    });

    it("30 6,14,16 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 06:30 AM, 02:30 PM and 04:30 PM");
    });

    it("0 * 31 * 1", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour, on day 31 of the month, and on Monday");
    });

    it("0 * 31 * 1-5", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every hour, on day 31 of the month, and Monday through Friday",
      );
    });

    it("0 * 31 * 1-5/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every hour, on day 31 of the month, and every 2 days of the week, Monday through Friday",
      );
    });

    it("0 * 31 * 1-5/2 with logicalAndDayFields", function () {
      assert.equal(
        cronstrue.toString("0 * 31 * 1-5/2", { logicalAndDayFields: true }),
        "Every hour, on day 31 of the month, every 2 days of the week, Monday through Friday",
      );
    });

    it("0 * 31 * */2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every hour, on day 31 of the month, and every 2 days of the week",
      );
    });

    it("0 * 31 * 2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { logicalAndDayFields: true }),
        "Every hour, on day 31 of the month, only on Tuesday",
      );
    });

    it("0 0 0 1,2,3 * WED,FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { logicalAndDayFields: true }),
        "At 12:00 AM, on day 1, 2, and 3 of the month, only on Wednesday and Friday",
      );
    });

    it("0 2,16 1,8,15,22 * 1,2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { logicalAndDayFields: true }),
        "At 02:00 AM and 04:00 PM, on day 1, 8, 15, and 22 of the month, only on Monday and Tuesday",
      );
    });

    it("0 45 12 22,17,6,30,26 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:45 PM, on day 6, 17, 22, 26, and 30 of the month",
      );
    });
  });

  describe("weekday", function () {
    it("* * LW * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, on the last weekday of the month");
    });

    it("* * WL * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, on the last weekday of the month");
    });

    it("* * 1W * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, on the first weekday of the month");
    });

    it("* * 13W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, on the weekday nearest day 13 of the month",
      );
    });

    it("* * W1 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, on the first weekday of the month");
    });

    it("* * 5W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, on the weekday nearest day 5 of the month",
      );
    });

    it("* * W5 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, on the weekday nearest day 5 of the month",
      );
    });

    it("0 0 1W-2 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 2 days before the first weekday of the month",
      );
    });

    it("0 0 15W+3 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 3 days after the weekday nearest day 15 of the month",
      );
    });

    it("0 0 L-3W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on the weekday nearest 3 days before the last day of the month",
      );
    });

    it("0 0 L-1W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on the weekday nearest 1 day before the last day of the month",
      );
    });

    it("0 0 0 L-5W * ?", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on the weekday nearest 5 days before the last day of the month",
      );
    });

    it("0 0 L-30W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on the weekday nearest 30 days before the last day of the month",
      );
    });

    // A leading zero does not change a day offset: "L-030W" is L-30W, as in Quartz, and "1W-02" is 1W-2
    it("0 0 L-030W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on the weekday nearest 30 days before the last day of the month",
      );
    });

    it("0 0 1W-02 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 2 days before the first weekday of the month",
      );
    });

    it("0 0 15W+03 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 3 days after the weekday nearest day 15 of the month",
      );
    });
  });

  describe("last", function () {
    it("* * * * 4L", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, on the last Thursday of the month");
    });

    it("* * * * 5l", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, on the last Friday of the month");
    });

    it("* * l * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, on the last day of the month");
    });

    it("* * lw * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, on the last weekday of the month");
    });

    it("* * 15w * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, on the weekday nearest day 15 of the month",
      );
    });

    it("* * * * 1,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, only on Monday and on the last Friday of the month",
      );
    });

    it("* * * * 1,L", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, only on Monday and Saturday");
    });

    it("* * * * 1,L,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, only on Monday and Saturday and on the last Friday of the month",
      );
    });

    it("* * * * 5L,1", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, only on Monday and on the last Friday of the month",
      );
    });

    it("* * * * 5L,6L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, on the last Friday and Saturday of the month",
      );
    });

    it("* * * * 1#2,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, on the second Monday of the month and on the last Friday of the month",
      );
    });

    it("* * * * 1,3#2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, only on Monday and on the second Wednesday of the month",
      );
    });

    it("* * * * 3#2,1-2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, Monday through Tuesday and on the second Wednesday of the month",
      );
    });

    it("* * * * 1,3#2,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, only on Monday and on the second Wednesday of the month and on the last Friday of the month",
      );
    });

    it("* * * * 1-5/2,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, every 2 days of the week, Monday through Friday and on the last Friday of the month",
      );
    });

    it("0 12 15 * 1,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 15 of the month, and on Monday and on the last Friday of the month",
      );
    });

    it("0 12 15 * 5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 15 of the month, and on the last Friday of the month",
      );
    });

    it("0 12 15 * 1#2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 15 of the month, and on the second Monday of the month",
      );
    });

    it("0 12 15 * 1#2,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 15 of the month, and on the second Monday of the month and on the last Friday of the month",
      );
    });

    it("0 12 15 * 1,3#2,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 15 of the month, and on Monday and on the second Wednesday of the month and on the last Friday of the month",
      );
    });

    it("0 12 15 * 5L with logicalAndDayFields", function () {
      assert.equal(
        cronstrue.toString("0 12 15 * 5L", { logicalAndDayFields: true }),
        "At 12:00 PM, on day 15 of the month, on the last Friday of the month",
      );
    });

    it("*/5 * L JAN *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 5 minutes, on the last day of the month, only in January",
      );
    });

    it("0 20 15,L * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 08:00 PM, on day 15 of the month and on the last day of the month",
      );
    });

    it("0 20 1-10,20-L * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 08:00 PM, on day 1 through 10 and 20 through the last day of the month",
      );
    });

    it("0 15 10 * * L", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 10:15 AM, only on Saturday");
    });

    it("0 15 10 L * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 10:15 AM, on the last day of the month");
    });

    it("0 0 0 L-5 * ?", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 5 days before the last day of the month",
      );
    });

    it("0 0 L-30 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 30 days before the last day of the month",
      );
    });

    // A leading zero does not change a day offset: "L-030" is L-30, as in Quartz, and "L-00" is L-0
    it("0 0 L-030 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 30 days before the last day of the month",
      );
    });

    it("0 0 L-005 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 5 days before the last day of the month",
      );
    });

    it("0 0 L-0 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 0 days before the last day of the month",
      );
    });

    it("0 0 L-00 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 0 days before the last day of the month",
      );
    });

    it("0 0 1,L-030 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on day 1 of the month and 30 days before the last day of the month",
      );
    });

    it("0 20 L,15 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 08:00 PM, on day 15 of the month and on the last day of the month",
      );
    });

    it("0 20 20-L,1-5 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 08:00 PM, on day 1 through 5 and 20 through the last day of the month",
      );
    });

    it("0 0 1,L-3 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on day 1 of the month and 3 days before the last day of the month",
      );
    });

    it("0 0 L-3,1,15 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on day 1 and 15 of the month and 3 days before the last day of the month",
      );
    });

    it("0 0 L-1,L * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on the last day of the month and 1 day before the last day of the month",
      );
    });

    it("0 0 1-5/2,L * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, every 2 days in a month, between day 1 and 5 of the month and on the last day of the month",
      );
    });

    it("0 0 L-3,L-1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 3 days before the last day of the month and 1 day before the last day of the month",
      );
    });

    it("0 0 *,L-3 * MON", function () {
      // "*" already covers every day of the month, so this is the same as "0 0 * * MON"
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, only on Monday");
    });
  });

  describe("count of 1", function () {
    it("1 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 1 minute past the hour");
    });

    it("1 * * * * (verbose)", function () {
      assert.equal(
        cronstrue.toString("1 * * * *", { verbose: true }),
        "At 1 minute past the hour, every hour, every day",
      );
    });

    it("1/15 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 15 minutes, starting at 1 minute past the hour",
      );
    });

    it("1 * * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 1 second past the minute");
    });

    it("1/1 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 1 minute, starting at 1 minute past the hour",
      );
    });

    it("5-10/1 * * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 1 second, seconds 5 through 10 past the minute",
      );
    });

    it("0 2/1 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "On the hour, every 1 hour, starting at 02:00 AM");
    });

    it("0 0 L-1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 1 day before the last day of the month",
      );
    });

    it("0 0 1W-1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 1 day before the first weekday of the month",
      );
    });

    it("0 0 15W+1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, 1 day after the weekday nearest day 15 of the month",
      );
    });

    it("0 0 0 1 1 ? 2020/1", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on day 1 of the month, only in January, every 1 year, 2020 through 9999",
      );
    });

    // A list is not a count, so the unit stays plural
    it("1,15 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 1 and 15 minutes past the hour");
    });
  });

  describe("dayOfWeekStartIndexZero=false", function () {
    it("23 12 * * 1#2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { dayOfWeekStartIndexZero: false }),
        "At 12:23 PM, on the second Sunday of the month",
      );
    });

    it("* * * ? * 2-6/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { dayOfWeekStartIndexZero: false }),
        "Every second, every 2 days of the week, Monday through Friday",
      );
    });

    it("* * * ? * 7", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { dayOfWeekStartIndexZero: false }),
        "Every second, only on Saturday",
      );
    });

    it("* * * ? * 1,2,3,4,5", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { dayOfWeekStartIndexZero: false }),
        "Every second, only on Sunday, Monday, Tuesday, Wednesday, and Thursday",
      );
    });

    it("0 * ? * 1/1", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { dayOfWeekStartIndexZero: false }),
        "Every hour, Sunday through Saturday",
      );
    });

    it("0 * ? * 2/1", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { dayOfWeekStartIndexZero: false }),
        "Every hour, Monday through Saturday",
      );
    });

    it("0 0 ? * 2#1", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { dayOfWeekStartIndexZero: false }),
        "At 12:00 AM, on the first Monday of the month",
      );
    });

    it("0 0 ? * 2#5", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { dayOfWeekStartIndexZero: false }),
        "At 12:00 AM, on the fifth Monday of the month",
      );
    });
  });

  describe("monthStartIndexZero=true", function () {
    // A leading zero does not change a month: "011" is 11 (December), as in "11"
    it("30 * * 011 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { monthStartIndexZero: true }),
        "At 30 minutes past the hour, only in December",
      );
    });

    it("* * * 7 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { monthStartIndexZero: true }),
        "Every minute, only in August",
      );
    });

    it("30 * * 6-8 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { monthStartIndexZero: true }),
        "At 30 minutes past the hour, July through September",
      );
    });

    it("30 * * 1-10/2 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { monthStartIndexZero: true }),
        "At 30 minutes past the hour, every 2 months, February through November",
      );
    });

    it("30 * * 4,5,6 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { monthStartIndexZero: true }),
        "At 30 minutes past the hour, only in May, June, and July",
      );
    });

    it("30 * * */10 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { monthStartIndexZero: true }),
        "At 30 minutes past the hour, every 10 months",
      );
    });

    it("30 * * 2/11 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { monthStartIndexZero: true }),
        "At 30 minutes past the hour, every 11 months, March through December",
      );
    });

    it("30 * * 1/2 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { monthStartIndexZero: true }),
        "At 30 minutes past the hour, every 2 months, February through December",
      );
    });

    it("30 * * JAN *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { monthStartIndexZero: true }),
        "At 30 minutes past the hour, only in January",
      );
    });
  });

  describe("non-trivial expressions", function () {
    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 5 minutes, between 03:00 PM and 03:59 PM, Monday through Friday",
      );
    });

    it("* * * * MON#3", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every minute, on the third Monday of the month");
    });

    it("0 0 ? * MON#1", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, on the first Monday of the month");
    });

    it("0 0 ? * MON#2", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, on the second Monday of the month");
    });

    it("0 0 ? * MON#5", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, on the fifth Monday of the month");
    });

    it("* * * * MON#3,THU#1", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, on the third Monday and first Thursday of the month",
      );
    });

    it("5-10 * * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Seconds 5 through 10 past the minute");
    });

    it("5-10 30-35 10-12 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Seconds 5 through 10 past the minute, minutes 30 through 35 past the hour, between 10:00 AM and 12:59 PM",
      );
    });

    it("30 */5 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 30 seconds past the minute, every 5 minutes");
    });

    it("10 0/5 * * * ?", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 10 seconds past the minute, every 5 minutes");
    });

    it("2-59/3 1,9,22 11-26 1-6 ?", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 3 minutes, minutes 2 through 59 past the hour, at 01:00 AM through 01:59 AM, 09:00 AM through 09:59 AM, and 10:00 PM through 10:59 PM, between day 11 and 26 of the month, January through June",
      );
    });

    it("23 12 * JAN-FEB * 2013-2014", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:23 PM, January through February, 2013 through 2014",
      );
    });

    it("23 12 * JAN-MAR * 2013-2015", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:23 PM, January through March, 2013 through 2015",
      );
    });

    it("12-50 0-10 6 * * * 2022", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Seconds 12 through 50 past the minute, minutes 0 through 10 past the hour, at 06:00 AM, only in 2022",
      );
    });

    it("0 0/30 8-9 5,20 * ?", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 30 minutes, between 08:00 AM and 09:59 AM, on day 5 and 20 of the month",
      );
    });

    it("23 12 * * SUN#2", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:23 PM, on the second Sunday of the month");
    });

    it("0 25 7-19/8 ? * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 25 minutes past the hour, every 8 hours, between 07:00 AM and 07:59 PM",
      );
    });

    it("0 25 7-20/13 ? * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 25 minutes past the hour, every 13 hours, between 07:00 AM and 08:59 PM",
      );
    });

    it("0 0 8 1/3 * ? *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 08:00 AM, every 3 days in a month");
    });

    it("0 0 14 */30 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 02:00 PM, every 30 days in a month");
    });

    it("0 15 10 ? * */3", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 10:15 AM, every 3 days of the week");
    });

    it("* * * ? * 1-5/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every second, every 2 days of the week, Monday through Friday",
      );
    });

    it("0 5 7 2 1/3 ? *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 07:05 AM, on day 2 of the month, every 3 months",
      );
    });

    it("0 15 6 1 1 ? 1/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 06:15 AM, on day 1 of the month, only in January, every 2 years",
      );
    });

    it("2,4-5 1 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 2 and 4 through 5 minutes past the hour, at 01:00 AM",
      );
    });

    it("2,26-28 18 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 2 and 26 through 28 minutes past the hour, at 06:00 PM",
      );
    });

    it("5/30 * * * * ?", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 30 seconds, starting at 5 seconds past the minute",
      );
    });

    it("0 5/30 * * * ?", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 30 minutes, starting at 5 minutes past the hour",
      );
    });

    it("* * 5/8 * * ?", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every second, every 8 hours, starting at 05:00 AM");
    });

    it("0 5 7 2/3 * ? *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 07:05 AM, every 3 days in a month, starting on day 2 of the month",
      );
    });

    it("0 5 7 ? 3/2 ? *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 07:05 AM, every 2 months, March through December",
      );
    });

    it("0 5 7 ? * 2/3 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 07:05 AM, every 3 days of the week, Tuesday through Saturday",
      );
    });

    it("0 5 7 ? * ? 2016/4", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 07:05 AM, every 4 years, 2016 through 9999");
    });

    it("5 7 1 * * 2016/4", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 07:05 AM, on day 1 of the month, every 4 years, 2016 through 9999",
      );
    });

    it("23 12 * JAN-MAR * 2013-2021/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:23 PM, January through March, every 2 years, 2013 through 2021",
      );
    });

    it("0 30 10-13 ? * wed,FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 30 minutes past the hour, between 10:00 AM and 01:59 PM, only on Wednesday and Friday",
      );
    });

    it("0 00 10 ? * MON-THU,SUN *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 10:00 AM, only on Monday through Thursday and Sunday",
      );
    });

    it("0 0 0 1,2,3 * WED,FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on day 1, 2, and 3 of the month, and on Wednesday and Friday",
      );
    });

    it("0 2,16 1,8,15,22 * 1,2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 02:00 AM and 04:00 PM, on day 1, 8, 15, and 22 of the month, and on Monday and Tuesday",
      );
    });

    it("0 */4 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "On the hour, every 4 hours");
    });

    it("0 */4,6 * * * ", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "On the hour, every 4 hours and at 06:00 AM");
    });

    it("5 30 6,14,16 5 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 5 seconds past the minute, at 30 minutes past the hour, at 06:00 AM, 02:00 PM, and 04:00 PM, on day 5 of the month",
      );
    });

    it("0-20/3 9 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 3 minutes, minutes 0 through 20 past the hour, between 09:00 AM and 09:59 AM",
      );
    });

    it("5-45/10,*/5,9 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 10 minutes, minutes 5 through 45 past the hour, every 5 minutes, and at 9 minutes past the hour",
      );
    });

    it("1-3,*/10 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Minutes 1 through 3 past the hour and every 10 minutes",
      );
    });

    it("0 12 1-5,*/2 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, between day 1 and 5 of the month and every 2 days in a month",
      );
    });

    it("0 12 */2,1-5 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, every 2 days in a month and between day 1 and 5 of the month",
      );
    });

    it("0 12 * * 1-2,*/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, Monday through Tuesday and every 2 days of the week",
      );
    });

    it("0 12 10 * 1-2,*/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 10 of the month, and Monday through Tuesday and every 2 days of the week",
      );
    });

    it("0 12 10 * */2,1-2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 10 of the month, and every 2 days of the week and Monday through Tuesday",
      );
    });

    it("0 12 10 * 1-2,*/2 with logicalAndDayFields", function () {
      assert.equal(
        cronstrue.toString("0 12 10 * 1-2,*/2", { logicalAndDayFields: true }),
        "At 12:00 PM, on day 10 of the month, Monday through Tuesday and every 2 days of the week",
      );
    });

    it("0 12 10 * */2,1", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 10 of the month, and every 2 days of the week and on Monday",
      );
    });

    it("0 12 10 * 1-5/2,6", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 10 of the month, and every 2 days of the week, Monday through Friday and on Saturday",
      );
    });

    it("0 12 10 * */2,1,3", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 10 of the month, and every 2 days of the week, on Monday, and on Wednesday",
      );
    });

    it("0 12 10 * 5,*/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 10 of the month, and on Friday and every 2 days of the week",
      );
    });

    it("0 12 10 * 1,3,*/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 10 of the month, and on Monday, on Wednesday, and every 2 days of the week",
      );
    });

    it("0 12 10 * */2,1/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 PM, on day 10 of the month, and every 2 days of the week and every 2 days of the week, starting on Monday",
      );
    });

    it("0 12 10 * */2,1 with logicalAndDayFields", function () {
      assert.equal(
        cronstrue.toString("0 12 10 * */2,1", { logicalAndDayFields: true }),
        "At 12:00 PM, on day 10 of the month, every 2 days of the week and only on Monday",
      );
    });

    it("*/5 0-4,6-8 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 5 minutes, at 12:00 AM through 04:59 AM and 06:00 AM through 08:59 AM",
      );
    });

    it("0 9 * * 0-4/2,5,6", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 09:00 AM, every 2 days of the week, Sunday through Thursday, only on Friday, and only on Saturday",
      );
    });

    it("0 9 * * 5,0-4/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 09:00 AM, only on Friday and every 2 days of the week, Sunday through Thursday",
      );
    });

    it("* 1-2,22-23 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, at 01:00 AM through 02:59 AM and 10:00 PM through 11:59 PM",
      );
    });

    it("*/10 8-12/2,14-18 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 10 minutes, every 2 hours, between 08:00 AM and 12:59 PM and between 02:00 PM and 06:59 PM",
      );
    });

    it("15 */6,13-14 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 15 minutes past the hour, every 6 hours and between 01:00 PM and 02:59 PM",
      );
    });

    it("0 0/5 14,18 * * ?", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 5 minutes, at 02:00 PM through 02:59 PM and 06:00 PM through 06:59 PM",
      );
    });

    it("*/5 6,8-9 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 5 minutes, at 06:00 AM through 06:59 AM and 08:00 AM through 09:59 AM",
      );
    });

    it("* 9,17 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every minute, at 09:00 AM through 09:59 AM and 05:00 PM through 05:59 PM",
      );
    });

    it("*/10 30 9,17 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Every 10 seconds, at 30 minutes past the hour, at 09:00 AM through 09:59 AM and 05:00 PM through 05:59 PM",
      );
    });

    it("0-30 6,8-9 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Minutes 0 through 30 past the hour, at 06:00 AM through 06:59 AM and 08:00 AM through 09:59 AM",
      );
    });

    it("0-30 9,17 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Minutes 0 through 30 past the hour, at 09:00 AM through 09:59 AM and 05:00 PM through 05:59 PM",
      );
    });

    it("0,10-20/5 * * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 0 seconds past the minute and every 5 seconds, seconds 10 through 20 past the minute",
      );
    });

    it("5,0/20 * * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 5 seconds past the minute and every 20 seconds, starting at 0 seconds past the minute",
      );
    });

    it("0,10-50/20 9 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "On the hour and every 20 minutes, minutes 10 through 50 past the hour, between 09:00 AM and 09:59 AM",
      );
    });

    it("5-9,0,30-50/10 8 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "Minutes 5 through 9 past the hour, on the hour, and every 10 minutes, minutes 30 through 50 past the hour, between 08:00 AM and 08:59 AM",
      );
    });

    it("5,0/20 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 5 minutes past the hour and every 20 minutes, starting on the hour",
      );
    });
  });

  describe("@ expressions", function () {
    it("@yearly", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on day 1 of the month, only in January",
      );
    });

    it("@annually", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string),
        "At 12:00 AM, on day 1 of the month, only in January",
      );
    });

    it("@monthly", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, on day 1 of the month");
    });

    it("@weekly", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM, only on Sunday");
    });

    it("@daily", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("@midnight", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "At 12:00 AM");
    });

    it("@hourly", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every hour");
    });

    it("@reboot", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Run once, at startup");
    });

    describe("numbering options", function () {
      const aliases = [
        ["@yearly", "At 12:00 AM, on day 1 of the month, only in January"],
        ["@annually", "At 12:00 AM, on day 1 of the month, only in January"],
        ["@weekly", "At 12:00 AM, only on Sunday"],
      ];

      for (const [alias, description] of aliases) {
        for (const dayOfWeekStartIndexZero of [true, false]) {
          for (const monthStartIndexZero of [false, true]) {
            it(`${alias}, dayOfWeekStartIndexZero=${dayOfWeekStartIndexZero}, monthStartIndexZero=${monthStartIndexZero}`, function () {
              assert.equal(cronstrue.toString(alias, { dayOfWeekStartIndexZero, monthStartIndexZero }), description);
            });
          }
        }
      }
    });
  });

  describe("verbose", function () {
    it("30 4 1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { verbose: true }),
        "At 04:30 AM, on day 1 of the month",
      );
    });

    it("0 13 * * 1", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { verbose: true }), "At 01:00 PM, only on Monday");
    });

    // A step which doesn't divide the field evenly spells out the values it matches
    it("*/50 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string), "Every 50 minutes");
      assert.equal(
        cronstrue.toString(this.test?.title as string, { verbose: true }),
        "Every 50 minutes, at 0 and 50 minutes past the hour, every hour, every day",
      );
    });

    it("*/7 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { verbose: true }),
        "Every 7 minutes, at 0, 7, 14, 21, 28, 35, 42, 49, and 56 minutes past the hour, every hour, every day",
      );
    });

    it("*/59 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { verbose: true }),
        "Every 59 minutes, at 0 and 59 minutes past the hour, every hour, every day",
      );
    });

    it("0 */7 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { verbose: true }),
        "On the hour, every 7 hours, at 12:00 AM, 07:00 AM, 02:00 PM, and 09:00 PM, every day",
      );
    });

    it("*/50 * * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { verbose: true }),
        "Every 50 seconds, at 0 and 50 seconds past the minute, every minute, every hour, every day",
      );
    });

    // A step which divides the field evenly is a constant interval and stays as it is
    it("*/15 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { verbose: true }),
        "Every 15 minutes, every hour, every day",
      );
    });

    it("*/30 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { verbose: true }),
        "Every 30 minutes, every hour, every day",
      );
    });

    // A range with a step already states its bounds
    it("5-30/7 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { verbose: true }),
        "Every 7 minutes, minutes 5 through 30 past the hour, every hour, every day",
      );
    });
  });

  describe("errors", function () {
    it("out-of-range item in a list that also has *", function () {
      assert.throws(function () {
        cronstrue.toString("0 *,24 * * *");
      }, "hours part must be >= 0 and <= 23");
    });

    it("zero step in a wildcard expression", function () {
      assert.throws(function () {
        cronstrue.toString("*/0 * * * *");
      }, "step value must be greater than 0");
    });

    it("zero step after a starting value", function () {
      assert.throws(function () {
        cronstrue.toString("0/0 * * * *");
      }, "step value must be greater than 0");
    });

    it("zero step in the day-of-month field", function () {
      assert.throws(function () {
        cronstrue.toString("0 0 */0 * *");
      }, "step value must be greater than 0");
    });

    it("zero steps in multiple fields", function () {
      assert.throws(function () {
        cronstrue.toString("*/0 */0 * * *");
      }, "step value must be greater than 0");
    });

    it("second out of range", function () {
      assert.throws(function () {
        cronstrue.toString("61 * * * * *");
      }, "seconds part must be >= 0 and <= 59");
    });

    it("minute out of range", function () {
      assert.throws(function () {
        cronstrue.toString("0 -1 * * * *");
      }, "minutes part must be >= 0 and <= 59");
    });

    it("hour out of range", function () {
      assert.throws(function () {
        cronstrue.toString("0 0 24 * * *");
      }, "hours part must be >= 0 and <= 23");
    });

    it("dayOfMonth out of range", function () {
      assert.throws(function () {
        cronstrue.toString("0 0 0 32 * *");
      }, "DOM part must be >= 1 and <= 31");
    });

    it("dayOfMonth last day offset out of range", function () {
      for (const dom of ["L-31", "L-99", "L-100", "L-31W", "1,L-31", "L-3,L-45", "1-L-31", "L-031", "L-031W"]) {
        assert.throws(function () {
          cronstrue.toString(`0 0 ${dom} * *`);
        }, "DOM last day offset must be >= 0 and <= 30");
      }
    });

    it("month out of range", function () {
      assert.throws(function () {
        cronstrue.toString("0 0 0 1 13 *", { monthStartIndexZero: false });
      }, "month part must be >= 1 and <= 12");

      assert.throws(function () {
        cronstrue.toString("0 0 0 1 13 *", { monthStartIndexZero: true });
      }, "month part must be >= 0 and <= 11");
    });

    it("dayOfWeek out of range", function () {
      assert.throws(function () {
        cronstrue.toString("0 0 0 1 12 8", { dayOfWeekStartIndexZero: true });
      }, "DOW part must be >= 0 and <= 6");

      assert.throws(function () {
        cronstrue.toString("0 0 0 1 12 8", { dayOfWeekStartIndexZero: false });
      }, "DOW part must be >= 1 and <= 7");

      assert.throws(function () {
        cronstrue.toString("0 0 ? * MON#0");
      }, "DOW nth weekday must be >= 1 and <= 5");

      assert.throws(function () {
        cronstrue.toString("0 0 ? * MON#6");
      }, "DOW nth weekday must be >= 1 and <= 5");

      assert.throws(function () {
        cronstrue.toString("0 0 ? * 1#9");
      }, "DOW nth weekday must be >= 1 and <= 5");

      assert.throws(function () {
        cronstrue.toString("0 0 ? * MON#01");
      }, "DOW nth weekday must be >= 1 and <= 5");

      assert.throws(function () {
        cronstrue.toString("0 0 ? * 2#06", { dayOfWeekStartIndexZero: false });
      }, "DOW nth weekday must be >= 1 and <= 5");
    });

    it("range end out of range", function () {
      assert.throws(function () {
        cronstrue.toString("10-60 * * * * *");
      }, "seconds part must be >= 0 and <= 59");

      assert.throws(function () {
        cronstrue.toString("0 10-70 * * * *");
      }, "minutes part must be >= 0 and <= 59");

      assert.throws(function () {
        cronstrue.toString("0 0 20-30 * * *");
      }, "hours part must be >= 0 and <= 23");

      assert.throws(function () {
        cronstrue.toString("0 0 0 25-40 * *");
      }, "DOM part must be >= 1 and <= 31");

      assert.throws(function () {
        cronstrue.toString("0 0 0 1 10-15 *");
      }, "month part must be >= 1 and <= 12");

      assert.throws(function () {
        cronstrue.toString("0 0 0 * * 1-9", { dayOfWeekStartIndexZero: false });
      }, "DOW part must be >= 1 and <= 7");

      assert.throws(function () {
        cronstrue.toString("0 0 0 * * 1-0", { dayOfWeekStartIndexZero: false });
      }, "DOW part must be >= 1 and <= 7");

      assert.throws(function () {
        cronstrue.toString("0 0 0 * * 1-10", { dayOfWeekStartIndexZero: false });
      }, "DOW part must be >= 1 and <= 7");

      assert.throws(function () {
        cronstrue.toString("0 0 0 * * 1-70", { dayOfWeekStartIndexZero: true });
      }, "DOW part must be >= 0 and <= 6");

      assert.throws(function () {
        cronstrue.toString("0 0 0 * * 10", { dayOfWeekStartIndexZero: false });
      }, "DOW part must be >= 1 and <= 7");

      assert.throws(function () {
        cronstrue.toString("0 0 0 * * 70", { dayOfWeekStartIndexZero: true });
      }, "DOW part must be >= 0 and <= 6");
    });

    it("garbage expression", function () {
      assert.throws(function () {
        cronstrue.toString("sdlksldksldksd");
      }, "Error: Expression has only 1 part. At least 5 parts are required.");
    });

    it("too many parts", function () {
      assert.throws(function () {
        cronstrue.toString("* * * * * * * *");
      }, "Expression has 8 parts; too many!");
    });

    it("empty expression", function () {
      assert.throws(function () {
        cronstrue.toString("");
      }, "Error: cron expression is empty");
    });

    it("null expression", function () {
      assert.throws(function () {
        cronstrue.toString(null as any as string);
      }, "Error: cron expression is empty");
    });

    it("undefined expression", function () {
      assert.throws(function () {
        cronstrue.toString("");
      }, "Error: cron expression is empty");
    });

    it("'W' list is invalid", function () {
      assert.throws(function () {
        cronstrue.toString("0 30 14 1W,15W * ? *");
      }, "Error: The 'W' character can be specified only when the day-of-month is a single day, not a range or list of days.");
    });

    it("'W' offset is invalid unless a single day with a single offset", function () {
      for (const dom of ["1-5W", "LW-2", "1W+2+3", "1W+-2", "L-3W-2", "L-100W", "1,L-3W"]) {
        assert.throws(function () {
          cronstrue.toString(`0 0 ${dom} * *`);
        }, "Error: The 'W' character can be specified only when the day-of-month is a single day, not a range or list of days.");
      }
      assert.throws(function () {
        cronstrue.toString("0 0 1+2 * *");
      }, "Error: Expression contains invalid values: '+'");
    });

    it("garbage expression with option (throwExceptionOnParseError = false)", function () {
      assert.equal(
        cronstrue.toString("garbage", { throwExceptionOnParseError: false }),
        "An error occurred when generating the expression description. Check the cron expression syntax.",
      );
      assert.equal(
        cronstrue.toString("0 0 ? * MON#6", { throwExceptionOnParseError: false }),
        "An error occurred when generating the expression description. Check the cron expression syntax.",
      );
    });
  });
});
