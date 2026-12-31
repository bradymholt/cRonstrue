// Hindi

import { Locale } from "../locale";

export class hi implements Locale {
  use24HourTimeFormatByDefault() {
    return false;
  }
  dateBeforeTime() {
    return true;
  }
  conciseVerbosityReplacements() {
    return {
      // "every day", "every hour" and "every minute" are left out before a smaller unit
      "हर (?:दिन|घंटे|मिनट) (?=.)": "",
      // After "तक" (until) or "से" (from) the month or week has already been named
      "(तक|से) (?:महीने|सप्ताह) के हर": "$1 हर",
    };
  }

  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "एक्सप्रेशन का विवरण बनाते समय गड़बड़ी हुई। cron एक्सप्रेशन का सिंटैक्स जाँचें।";
  }
  everyMinute() {
    return "हर मिनट";
  }
  everyHour() {
    return "हर घंटे";
  }
  atSpace() {
    return " पर";
  }
  everyMinuteBetweenX0AndX1() {
    return "%s और %s के बीच हर मिनट";
  }
  at() {
    return " पर";
  }
  spaceAnd() {
    return " और";
  }
  everySecond() {
    return "हर सेकंड";
  }
  everyX0Seconds() {
    return "हर %s सेकंड में";
  }
  secondsX0ThroughX1PastTheMinute() {
    return "मिनट के सेकंड %s से %s तक";
  }
  atX0SecondsPastTheMinute() {
    return "मिनट शुरू होने के %s सेकंड बाद";
  }
  everyX0Minutes() {
    return "हर %s मिनट में";
  }
  minutesX0ThroughX1PastTheHour() {
    return "घंटे के मिनट %s से %s तक";
  }
  atX0MinutesPastTheHour() {
    return "घंटा शुरू होने के %s मिनट बाद";
  }
  everyX0Hours() {
    return "हर %s घंटे में";
  }
  betweenX0AndX1() {
    return "%s और %s के बीच";
  }
  atX0() {
    return "%s";
  }
  commaEveryDay() {
    return ", हर दिन";
  }
  commaEveryX0DaysOfTheWeek() {
    return ", सप्ताह के हर %s दिन में";
  }
  commaX0ThroughX1() {
    return ", %s से %s तक";
  }
  commaAndX0ThroughX1() {
    return ", और %s से %s तक";
  }
  commaDayX0ThroughDayX1() {
    return ", %s से %s";
  }
  first() {
    return "पहले";
  }
  second() {
    return "दूसरे";
  }
  third() {
    return "तीसरे";
  }
  fourth() {
    return "चौथे";
  }
  fifth() {
    return "पाँचवें";
  }
  commaOnThe() {
    return ", महीने के ";
  }
  spaceX0OfTheMonth() {
    return " %s को";
  }
  // "last", because the phrases it goes in already end in "date" ("महीने की 20 से आखिरी तारीख तक")
  lastDay() {
    return "आखिरी";
  }
  commaOnTheLastX0OfTheMonth() {
    return ", महीने के आखिरी %s को";
  }
  commaOnlyOnX0() {
    return ", केवल %s को";
  }
  commaAndOnX0() {
    return ", और %s को";
  }
  commaEveryX0Months() {
    return ", हर %s महीने में";
  }
  commaOnlyInX0() {
    return ", केवल %s में";
  }
  commaOnTheLastDayOfTheMonth() {
    return ", महीने के आखिरी दिन";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return ", महीने के आखिरी कामकाजी दिन";
  }
  commaDaysBeforeTheLastDayOfTheMonth() {
    return ", महीने के आखिरी दिन से %s दिन पहले";
  }
  commaOnTheWeekdayNearestX0DaysBeforeTheLastDayOfTheMonth() {
    return ", महीने के आखिरी दिन से %s दिन पहले के सबसे नज़दीकी कामकाजी दिन";
  }
  // "of the month" is part of these two because it changes with the noun: "महीने के" for a day, "महीने की" for a date
  firstWeekday() {
    return "महीने के पहले कामकाजी दिन";
  }
  weekdayNearestDayX0() {
    return "महीने की %s तारीख के सबसे नज़दीकी कामकाजी दिन";
  }
  commaOnTheX0OfTheMonth() {
    return ", %s";
  }
  commaDaysBeforeTheX0OfTheMonth() {
    return ", %s दिन पहले (%s से)";
  }
  commaDaysAfterTheX0OfTheMonth() {
    return ", %s दिन बाद (%s से)";
  }
  commaEveryX0Days() {
    return ", महीने के हर %s दिन में";
  }
  commaBetweenDayX0AndX1OfTheMonth() {
    return ", महीने की %s से %s तारीख तक";
  }
  commaOnDayX0OfTheMonth() {
    return ", महीने की %s तारीख को";
  }
  commaEveryX0Years() {
    return ", हर %s साल में";
  }
  // "05:00 AM से" (from 05:00 AM). It replaces "को" (on) or "में" (in), and isn't needed after "बाद" (after) or "ही" (as
  // soon as). "केवल" (only) is dropped too: "केवल शनिवार को" (only on Saturday) becomes "शनिवार से" (from Saturday).
  commaStartingX0(s = "") {
    if (/ (?:बाद|ही)$/.test(s)) return s;
    return s.replace(/^केवल /, "").replace(/(?: को| में)?$/, " से");
  }
  daysOfTheWeek() {
    return ["रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"];
  }
  monthsOfTheYear() {
    return ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
  }

  atReboot() {
    return "सिस्टम शुरू होने पर एक बार चलाएँ";
  }

  onTheHour() {
    return "घंटा शुरू होते ही";
  }
}
