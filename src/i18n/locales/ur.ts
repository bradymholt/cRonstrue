// Urdu

import { Locale } from "../locale";

// Thursday (جمعرات) is the only feminine day name, so it takes "پہلی" and "کی" where the others take "پہلے" and "کے"
const isFeminine = (day?: string) => Number(day) === 4;

export class ur implements Locale {
  use24HourTimeFormatByDefault() {
    return true;
  }

  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "شیڈول کی تفصیل بناتے ہوئے خرابی پیش آئی۔ براہ کرم cron ایکسپریشن کی ترتیب چیک کریں۔";
  }
  everyMinute() {
    return "ہر منٹ";
  }
  everyHour() {
    return "ہر گھنٹے";
  }
  atSpace() {
    return "بوقت ";
  }
  everyMinuteBetweenX0AndX1() {
    return "%s اور %s کے درمیان ہر منٹ";
  }
  at() {
    return "بوقت";
  }
  spaceAnd() {
    return " اور";
  }
  everySecond() {
    return "ہر سیکنڈ";
  }
  everyX0Seconds() {
    return "ہر %s سیکنڈ بعد";
  }
  secondsX0ThroughX1PastTheMinute() {
    return "منٹ کے سیکنڈ %s سے %s تک";
  }
  atX0SecondsPastTheMinute() {
    return "منٹ شروع ہونے کے %s سیکنڈ بعد";
  }
  everyX0Minutes() {
    return "ہر %s منٹ بعد";
  }
  minutesX0ThroughX1PastTheHour() {
    return "گھنٹے کے منٹ %s سے %s تک";
  }
  atX0MinutesPastTheHour() {
    return "گھنٹہ شروع ہونے کے %s منٹ بعد";
  }
  everyX0Hours() {
    return "ہر %s گھنٹے بعد";
  }
  betweenX0AndX1() {
    return "%s اور %s کے درمیان";
  }
  atX0() {
    return "بوقت %s";
  }
  commaEveryDay() {
    return "، ہر روز";
  }
  commaEveryX0DaysOfTheWeek() {
    return "، ہفتے میں ہر %s دن بعد";
  }
  commaX0ThroughX1() {
    return "، %s سے %s تک";
  }
  commaAndX0ThroughX1() {
    return "، اور %s سے %s تک";
  }
  first(day?: string) {
    return isFeminine(day) ? "پہلی" : "پہلے";
  }
  second(day?: string) {
    return isFeminine(day) ? "دوسری" : "دوسرے";
  }
  third(day?: string) {
    return isFeminine(day) ? "تیسری" : "تیسرے";
  }
  fourth(day?: string) {
    return isFeminine(day) ? "چوتھی" : "چوتھے";
  }
  fifth() {
    return "پانچویں";
  }
  commaOnThe(_nth?: string, day?: string) {
    return isFeminine(day) ? "، مہینے کی " : "، مہینے کے ";
  }
  spaceX0OfTheMonth() {
    return " %s کو";
  }
  lastDay() {
    return "آخری دن";
  }
  commaOnTheLastX0OfTheMonth(day?: string) {
    return isFeminine(day) ? "، مہینے کی آخری %s کو" : "، مہینے کے آخری %s کو";
  }
  commaOnlyOnX0() {
    return "، صرف %s کو";
  }
  commaAndOnX0() {
    return "، اور %s کو";
  }
  commaEveryX0Months() {
    return "، ہر %s ماہ بعد";
  }
  commaOnlyInX0() {
    return "، صرف %s میں";
  }
  commaOnTheLastDayOfTheMonth() {
    return "، مہینے کے آخری دن";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return "، مہینے کے آخری کام کے دن";
  }
  commaDaysBeforeTheLastDayOfTheMonth() {
    return "، مہینے کے آخری دن سے %s دن پہلے";
  }
  commaOnTheWeekdayNearestX0DaysBeforeTheLastDayOfTheMonth() {
    return "، اس کام کے دن جو مہینے کے آخری دن سے %s دن پہلے کے قریب ترین ہو";
  }
  firstWeekday() {
    return "پہلے کام کے دن";
  }
  weekdayNearestDayX0() {
    return "اس کام کے دن جو %s تاریخ کے قریب ترین ہو";
  }
  commaOnTheX0OfTheMonth() {
    return "، مہینے کے %s";
  }
  commaEveryX0Days() {
    return "، مہینے میں ہر %s دن بعد";
  }
  commaBetweenDayX0AndX1OfTheMonth() {
    return "، مہینے کی %s سے %s تاریخ تک";
  }
  commaOnDayX0OfTheMonth() {
    return "، مہینے کی %s تاریخ کو";
  }
  commaEveryHour() {
    return "، ہر گھنٹے";
  }
  commaEveryX0Years() {
    return "، ہر %s سال بعد";
  }
  commaStartingX0() {
    return "، %s سے شروع";
  }
  daysOfTheWeek() {
    return ["اتوار", "پیر", "منگل", "بدھ", "جمعرات", "جمعہ", "ہفتہ"];
  }
  monthsOfTheYear() {
    return ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"];
  }

  atReboot() {
    return "ایک بار، سسٹم شروع ہونے پر";
  }

  onTheHour() {
    return "گھنٹے کے آغاز پر";
  }
}
