// Ukranian

import { Locale } from "../locale";
import { startsWithRange } from "../localeHelpers";

// words for 1, for 2 to 4 and for the rest: "21 хвилину", "22 хвилини", "12 хвилин"
const getPhraseByNumber = (str: string | undefined, words: [string, string, string]) => {
  const number = Number(str);
  const lastDigit = number % 10;
  if (Math.floor((number % 100) / 10) === 1) {
    return words[2];
  }
  return lastDigit === 1 ? words[0] : lastDigit >= 2 && lastDigit <= 4 ? words[1] : words[2];
};
// понеділок, вівторок and четвер are masculine, the other days are feminine
const getPhraseByDayOfWeek = (str: string | undefined, masculine: string, feminine: string) =>
  ["1", "2", "4"].indexOf(str ?? "") > -1 ? masculine : feminine;

export class uk implements Locale {
  use24HourTimeFormatByDefault() {
    return true;
  }
  everyMinute() {
    return "щохвилини";
  }
  everyHour() {
    return "щогодини";
  }
  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "Відбулася помилка під час генерації опису. Перевірте правильність написання cron виразу.";
  }
  atSpace() {
    return "О ";
  }
  everyMinuteBetweenX0AndX1() {
    return "Щохвилини між %s та %s";
  }
  at() {
    return "О";
  }
  spaceAnd() {
    return " та";
  }
  everySecond() {
    return "Щосекунди";
  }
  everyX0Seconds(s?: string) {
    return getPhraseByNumber(s, ["кожну %s секунду", "кожні %s секунди", "кожні %s секунд"]);
  }
  secondsX0ThroughX1PastTheMinute() {
    return "з %s по %s секунду";
  }
  atX0SecondsPastTheMinute(s?: string) {
    return startsWithRange(s) ? "%s секунду" : "о %s секунді";
  }
  everyX0Minutes(s?: string) {
    return getPhraseByNumber(s, ["кожну %s хвилину", "кожні %s хвилини", "кожні %s хвилин"]);
  }
  minutesX0ThroughX1PastTheHour() {
    return "з %s по %s хвилину";
  }
  atX0MinutesPastTheHour(s?: string) {
    return startsWithRange(s) ? "%s хвилину" : "о %s хвилині";
  }
  everyX0Hours(s?: string) {
    return getPhraseByNumber(s, ["кожну %s годину", "кожні %s години", "кожні %s годин"]);
  }
  betweenX0AndX1() {
    return "між %s та %s";
  }
  atX0(s?: string) {
    return startsWithRange(s) ? "%s" : "о %s";
  }
  commaEveryDay() {
    return ", щоденно";
  }
  commaEveryX0DaysOfTheWeek() {
    return ", кожен %s день тижня";
  }
  commaX0ThroughX1() {
    return ", з %s по %s";
  }
  commaAndX0ThroughX1() {
    return ", та з %s по %s";
  }
  first(s?: string) {
    return getPhraseByDayOfWeek(s, "перший", "першу");
  }
  second(s?: string) {
    return getPhraseByDayOfWeek(s, "другий", "другу");
  }
  third(s?: string) {
    return getPhraseByDayOfWeek(s, "третій", "третю");
  }
  fourth(s?: string) {
    return getPhraseByDayOfWeek(s, "четвертий", "четверту");
  }
  fifth(s?: string) {
    return getPhraseByDayOfWeek(s, "п'ятий", "п'яту");
  }
  commaOnThe() {
    return ", в ";
  }
  spaceX0OfTheMonth() {
    return " %s місяця";
  }
  lastDay() {
    return "останній день";
  }
  commaOnTheLastX0OfTheMonth(s?: string) {
    return getPhraseByDayOfWeek(s, ", в останній %s місяця", ", в останню %s місяця");
  }
  commaOnlyOnX0(s?: string) {
    if (startsWithRange(s)) {
      return ", тільки %s";
    }
    return s && s[0] === "2" ? ", тільки у %s" : ", тільки в %s";
  }
  commaAndOnX0(s?: string) {
    if (startsWithRange(s)) {
      return ", і %s";
    }
    return s && s[0] === "2" ? ", і у %s" : ", і в %s";
  }
  commaEveryX0Months() {
    return ", кожен %s місяць";
  }
  commaOnlyInMonthX0() {
    return ", тільки %s";
  }
  commaOnlyInX0(s?: string) {
    return startsWithRange(s) ? ", тільки %s" : ", тільки в %s";
  }
  commaOnTheLastDayOfTheMonth() {
    return ", в останній день місяця";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return ", в останній будень місяця";
  }
  commaDaysBeforeTheLastDayOfTheMonth(s?: string) {
    return getPhraseByNumber(s, [
      ", за %s день до останнього дня місяця",
      ", за %s дні до останнього дня місяця",
      ", за %s днів до останнього дня місяця",
    ]);
  }
  firstWeekday() {
    return "перший будень";
  }
  weekdayNearestDayX0() {
    return "будень найближчий до %s дня";
  }
  commaOnTheX0OfTheMonth() {
    return ", в %s місяця";
  }
  commaEveryX0Days() {
    return ", кожен %s день";
  }
  commaBetweenDayX0AndX1OfTheMonth() {
    return ", між %s та %s днями місяця";
  }
  commaOnDayX0OfTheMonth(s?: string) {
    return startsWithRange(s) ? ", %s день місяця" : ", на %s день місяця";
  }
  commaEveryX0Years(s?: string) {
    return getPhraseByNumber(s, [", кожен %s рік", ", кожні %s роки", ", кожні %s років"]);
  }
  commaStartingX0() {
    return ", початок %s";
  }
  daysOfTheWeek() {
    return ["неділя", "понеділок", "вівторок", "середа", "четвер", "п'ятниця", "субота"];
  }
  daysOfTheWeekInCase(f: number = 2) {
    return f == 1
      ? ["неділі", "понеділка", "вівторка", "середи", "четверга", "п'ятниці", "суботи"]
      : ["неділю", "понеділок", "вівторок", "середу", "четвер", "п'ятницю", "суботу"];
  }
  // With the preposition, because a list can start with a range: "з січня по березень та в серпні"
  monthsOfTheYear() {
    return [
      "в січні",
      "в лютому",
      "в березні",
      "в квітні",
      "в травні",
      "в червні",
      "в липні",
      "в серпні",
      "у вересні",
      "в жовтні",
      "в листопаді",
      "в грудні",
    ];
  }
  monthsOfTheYearInCase(f?: number) {
    return f == 1
      ? [
          "січня",
          "лютого",
          "березня",
          "квітня",
          "травня",
          "червня",
          "липня",
          "серпня",
          "вересня",
          "жовтня",
          "листопада",
          "грудня",
        ]
      : [
          "січень",
          "лютий",
          "березень",
          "квітень",
          "травень",
          "червень",
          "липень",
          "серпень",
          "вересень",
          "жовтень",
          "листопад",
          "грудень",
        ];
  }

  atReboot() {
    return "Виконати один раз, при запуску";
  }

  onTheHour() {
    return "рівно о годині";
  }
}
