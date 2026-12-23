// Bengali

import { Locale } from "../locale";

// "শেষ দিন" (the last day) is not a date, so it can't be followed by "তারিখ"
const hasLastDay = (s?: string) => !!s && s.indexOf("L") > -1;

export class bn implements Locale {
  use24HourTimeFormatByDefault() {
    return false;
  }

  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "ক্রন এক্সপ্রেশনের বর্ণনা তৈরি করতে সমস্যা হয়েছে। এক্সপ্রেশনের সিনট্যাক্স পরীক্ষা করুন।";
  }
  everyMinute() {
    return "প্রতি মিনিটে";
  }
  everyHour() {
    return "প্রতি ঘণ্টায়";
  }
  atSpace() {
    return "সময় ";
  }
  everyMinuteBetweenX0AndX1() {
    return "%s থেকে %s-এর মধ্যে প্রতি মিনিটে";
  }
  at() {
    return "সময়";
  }
  spaceAnd() {
    return " এবং";
  }
  everySecond() {
    return "প্রতি সেকেন্ডে";
  }
  everyX0Seconds() {
    return "প্রতি %s সেকেন্ডে";
  }
  secondsX0ThroughX1PastTheMinute() {
    return "মিনিটের %s থেকে %s সেকেন্ড পর্যন্ত";
  }
  atX0SecondsPastTheMinute() {
    return "মিনিটের %s সেকেন্ডে";
  }
  everyX0Minutes() {
    return "প্রতি %s মিনিটে";
  }
  minutesX0ThroughX1PastTheHour() {
    return "ঘণ্টার %s থেকে %s মিনিট পর্যন্ত";
  }
  atX0MinutesPastTheHour() {
    return "ঘণ্টার %s মিনিটে";
  }
  everyX0Hours() {
    return "প্রতি %s ঘণ্টায়";
  }
  betweenX0AndX1() {
    return "%s থেকে %s-এর মধ্যে";
  }
  atX0() {
    return "সময় %s";
  }
  commaEveryDay() {
    return ", প্রতিদিন";
  }
  commaEveryX0DaysOfTheWeek() {
    return ", সপ্তাহে প্রতি %s দিনে";
  }
  commaX0ThroughX1() {
    return ", %s থেকে %s পর্যন্ত";
  }
  commaAndX0ThroughX1() {
    return ", এবং %s থেকে %s পর্যন্ত";
  }
  commaYearX0ThroughYearX1() {
    return ", %s থেকে %s সাল পর্যন্ত";
  }
  first() {
    return "প্রথম";
  }
  second() {
    return "দ্বিতীয়";
  }
  third() {
    return "তৃতীয়";
  }
  fourth() {
    return "চতুর্থ";
  }
  fifth() {
    return "পঞ্চম";
  }
  commaOnThe() {
    return ", মাসের ";
  }
  spaceX0OfTheMonth() {
    return " %s";
  }
  lastDay() {
    return "শেষ দিন";
  }
  commaOnTheLastX0OfTheMonth() {
    return ", মাসের শেষ %s";
  }
  commaOnlyOnX0() {
    return ", শুধু %s";
  }
  commaAndOnX0() {
    return ", এবং %s";
  }
  commaEveryX0Months() {
    return ", প্রতি %s মাসে";
  }
  commaOnlyInX0() {
    return ", শুধু %s মাসে";
  }
  commaOnlyInYearX0() {
    return ", শুধু %s সালে";
  }
  commaOnTheLastDayOfTheMonth() {
    return ", মাসের শেষ দিনে";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return ", মাসের শেষ কর্মদিবসে";
  }
  commaDaysBeforeTheLastDayOfTheMonth() {
    return ", মাসের শেষ দিনের %s দিন আগে";
  }
  commaOnTheWeekdayNearestX0DaysBeforeTheLastDayOfTheMonth() {
    return ", মাসের শেষ দিনের %s দিন আগের তারিখের নিকটতম কর্মদিবসে";
  }
  firstWeekday() {
    return "প্রথম কর্মদিবসে";
  }
  weekdayNearestDayX0() {
    return "%s তারিখের নিকটতম কর্মদিবসে";
  }
  commaOnTheX0OfTheMonth() {
    return ", মাসের %s";
  }
  commaEveryX0Days() {
    return ", মাসে প্রতি %s দিনে";
  }
  commaBetweenDayX0AndX1OfTheMonth(s?: string) {
    return hasLastDay(s) ? ", মাসের %s তারিখ থেকে %s পর্যন্ত" : ", মাসের %s থেকে %s তারিখ পর্যন্ত";
  }
  commaOnDayX0OfTheMonth(s?: string) {
    return hasLastDay(s) ? ", মাসের %s" : ", মাসের %s তারিখে";
  }
  commaEveryX0Years() {
    return ", প্রতি %s বছরে";
  }
  commaStartingX0() {
    return ", শুরু %s";
  }
  daysOfTheWeek() {
    return ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
  }
  monthsOfTheYear() {
    return [
      "জানুয়ারি",
      "ফেব্রুয়ারি",
      "মার্চ",
      "এপ্রিল",
      "মে",
      "জুন",
      "জুলাই",
      "আগস্ট",
      "সেপ্টেম্বর",
      "অক্টোবর",
      "নভেম্বর",
      "ডিসেম্বর",
    ];
  }

  atReboot() {
    return "চালু হওয়ার সময় একবার";
  }

  onTheHour() {
    return "ঘণ্টার শুরুতে";
  }
}
