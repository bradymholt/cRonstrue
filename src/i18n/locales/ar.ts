// Arabic

import { Locale } from "../locale";

// The noun changes with the number: 1 and 2 are the noun on its own ("كل دقيقة", "كل دقيقتين"), 3 to 10 take the
// plural ("كل 5 دقائق") and 11 to 99 take the singular ("كل 15 دقيقة"). After 100 this starts again.
const withCount = (s: string | undefined, one: string, two: string, few: string, many: string) => {
  const count = Number(s);
  if (count === 1) {
    return one;
  }
  if (count === 2) {
    return two;
  }
  const rest = count % 100;
  return `%s ${rest >= 3 && rest <= 10 ? few : rest >= 11 ? many : one}`;
};
const seconds = (s?: string) => withCount(s, "ثانية", "ثانيتين", "ثوانٍ", "ثانية");
const minutes = (s?: string) => withCount(s, "دقيقة", "دقيقتين", "دقائق", "دقيقة");
const hours = (s?: string) => withCount(s, "ساعة", "ساعتين", "ساعات", "ساعة");
const days = (s?: string) => withCount(s, "يوم", "يومين", "أيام", "يوماً");
const months = (s?: string) => withCount(s, "شهر", "شهرين", "أشهر", "شهراً");
const years = (s?: string) => withCount(s, "سنة", "سنتين", "سنوات", "سنة");

export class ar implements Locale {
  use24HourTimeFormatByDefault() {
    return true;
  }

  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "حدث خطأ في إنشاء وصف المصطلح٠ تأكد من تركيب مصطلح الكرون";
  }
  everyMinute() {
    return "كل دقيقة";
  }
  everyHour() {
    return "كل ساعة";
  }
  atSpace() {
    return "";
  }
  everyMinuteBetweenX0AndX1() {
    return "كل دقيقة بين %s و %s";
  }
  at() {
    return "";
  }
  spaceAnd() {
    return " و";
  }
  everySecond() {
    return "كل ثانية";
  }
  everyX0Seconds(s?: string) {
    return `كل ${seconds(s)}`;
  }
  secondsX0ThroughX1PastTheMinute() {
    return "الثواني %s حتى %s من بداية الدقيقة";
  }
  atX0SecondsPastTheMinute() {
    return "الثانية %s من بداية الدقيقة";
  }
  everyX0Minutes(s?: string) {
    return `كل ${minutes(s)}`;
  }
  minutesX0ThroughX1PastTheHour() {
    return "الدقائق %s حتى %s من بداية الساعة";
  }
  atX0MinutesPastTheHour() {
    return "الدقيقة %s من بداية الساعة";
  }
  everyX0Hours(s?: string) {
    return `كل ${hours(s)}`;
  }
  betweenX0AndX1() {
    return "بين %s و %s";
  }
  atX0() {
    return "%s";
  }
  commaEveryDay() {
    return "، كل يوم";
  }
  commaEveryX0DaysOfTheWeek(s?: string) {
    return `، كل ${days(s)} من الأسبوع`;
  }
  commaX0ThroughX1() {
    return "، %s حتى %s";
  }
  commaAndX0ThroughX1() {
    return "، و %s حتى %s";
  }
  first() {
    return "أول أيام";
  }
  second() {
    return "ثاني أيام";
  }
  third() {
    return "ثالث أيام";
  }
  fourth() {
    return "رابع أيام";
  }
  fifth() {
    return "خامس أيام";
  }
  commaOnThe() {
    return "، في";
  }
  spaceX0OfTheMonth() {
    return " %s من الشهر";
  }
  lastDay() {
    return "اليوم الأخير";
  }
  commaOnTheLastX0OfTheMonth() {
    return "، في يوم %s الأخير من الشهر";
  }
  commaOnlyOnX0() {
    return "، %s فقط";
  }
  commaAndOnX0() {
    return "، وفي %s";
  }
  commaEveryX0Months(s?: string) {
    return `، كل ${months(s)}`;
  }
  commaOnlyInX0() {
    return "، %s فقط";
  }
  commaOnTheLastDayOfTheMonth() {
    return "، في آخر يوم من الشهر";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return "، في آخر يوم عمل من الشهر";
  }
  commaDaysBeforeTheLastDayOfTheMonth(s?: string) {
    return `، قبل آخر يوم من الشهر ${Number(s) > 2 ? "بـ" : "ب"}${days(s)}`;
  }
  firstWeekday() {
    return "أول يوم عمل";
  }
  weekdayNearestDayX0() {
    return "يوم العمل الأقرب ليوم %s";
  }
  commaOnTheX0OfTheMonth() {
    return "، في %s من الشهر";
  }
  commaEveryX0Days(s?: string) {
    return `، كل ${days(s)}`;
  }
  commaBetweenDayX0AndX1OfTheMonth() {
    return "، بين يوم %s و %s من الشهر";
  }
  commaOnDayX0OfTheMonth() {
    return "، يوم %s من الشهر";
  }
  commaEveryHour() {
    return "، كل ساعة";
  }
  commaEveryX0Years(s?: string) {
    return `، كل ${years(s)}`;
  }
  commaStartingX0() {
    return "، بداية من %s";
  }
  daysOfTheWeek() {
    return ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  }
  monthsOfTheYear() {
    return [
      "يناير",
      "فبراير",
      "مارس",
      "أبريل",
      "مايو",
      "يونيو",
      "يوليو",
      "أغسطس",
      "سبتمبر",
      "أكتوبر",
      "نوفمبر",
      "ديسمبر",
    ];
  }

  atReboot() {
    return "تشغيل مرة واحدة، عند بدء التشغيل";
  }

  onTheHour() {
    return "في تمام الساعة";
  }
}
