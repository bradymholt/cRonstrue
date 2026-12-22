// Catalan
import { Locale } from "../locale";
import { startsWithRange } from "../localeHelpers";

// A count of 1 takes the singular unit
const isOne = (s?: string) => Number(s) === 1;

export class ca implements Locale {
  use24HourTimeFormatByDefault() {
    return true;
  }

  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "S'ha produït un error mentres es generava la descripció de l'expressió. Revisi la sintaxi de la expressió de cron.";
  }
  at() {
    return "A les";
  }
  atSpace() {
    return "A les ";
  }
  atX0(s?: string) {
    return startsWithRange(s) ? "%s" : "a les %s";
  }
  atX0MinutesPastTheHour(s?: string) {
    return startsWithRange(s) ? "%s minuts de l'hora" : "als %s minuts de l'hora";
  }
  atX0SecondsPastTheMinute(s?: string) {
    return startsWithRange(s) ? "%s segonds del minut" : "als %s segonds del minut";
  }
  betweenX0AndX1() {
    return "entre les %s i les %s";
  }
  commaBetweenDayX0AndX1OfTheMonth() {
    return ", entre els dies %s i %s del mes";
  }
  commaEveryDay() {
    return ", cada dia";
  }
  commaEveryX0Days() {
    return ", cada %s dies";
  }
  commaEveryX0DaysOfTheWeek() {
    return ", cada %s dies de la setmana";
  }
  commaEveryX0Months() {
    return ", cada %s mesos";
  }
  commaOnDayX0OfTheMonth(s?: string) {
    return startsWithRange(s) ? ", els dies %s del mes" : ", el dia %s del mes";
  }
  commaOnlyInX0(s?: string) {
    return startsWithRange(s) ? ", només %s" : ", només en %s";
  }
  commaOnlyOnX0(s?: string) {
    return startsWithRange(s) ? ", només %s" : ", només el %s";
  }
  commaAndOnX0() {
    return ", i el %s";
  }
  commaOnThe() {
    return ", en el ";
  }
  commaOnTheLastDayOfTheMonth() {
    return ", en l'últim dia del mes";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return ", en l'últim dia laborable del mes";
  }
  commaDaysBeforeTheLastDayOfTheMonth(s?: string) {
    return isOne(s) ? ", %s dia abans de l'últim dia del mes" : ", %s dies abans de l'últim dia del mes";
  }
  commaOnTheLastX0OfTheMonth() {
    return ", en l'últim %s del mes";
  }
  commaOnTheX0OfTheMonth() {
    return ", en el %s del mes";
  }
  commaX0ThroughX1() {
    return ", de %s a %s";
  }
  commaAndX0ThroughX1() {
    return ", i de %s a %s";
  }
  everyHour() {
    return "cada hora";
  }
  everyMinute() {
    return "cada minut";
  }
  everyMinuteBetweenX0AndX1() {
    return "cada minut entre les %s i les %s";
  }
  everySecond() {
    return "cada segon";
  }
  everyX0Hours(s?: string) {
    return isOne(s) ? "cada %s hora" : "cada %s hores";
  }
  everyX0Minutes(s?: string) {
    return isOne(s) ? "cada %s minut" : "cada %s minuts";
  }
  everyX0Seconds(s?: string) {
    return isOne(s) ? "cada %s segon" : "cada %s segons";
  }
  fifth() {
    return "cinquè";
  }
  first() {
    return "primer";
  }
  firstWeekday() {
    return "primer dia laborable";
  }
  fourth() {
    return "quart";
  }
  minutesX0ThroughX1PastTheHour() {
    return "del minut %s al %s passada l'hora";
  }
  second() {
    return "segon";
  }
  secondsX0ThroughX1PastTheMinute() {
    return "En els segons %s al %s de cada minut";
  }
  spaceAnd() {
    return " i";
  }
  spaceX0OfTheMonth() {
    return " %s del mes";
  }
  lastDay() {
    return "l'últim dia";
  }
  third() {
    return "tercer";
  }
  weekdayNearestDayX0() {
    return "dia laborable més proper al %s";
  }
  commaEveryX0Years(s?: string) {
    return isOne(s) ? ", cada %s any" : ", cada %s anys";
  }
  commaStartingX0() {
    return ", començant %s";
  }
  daysOfTheWeek() {
    return ["diumenge", "dilluns", "dimarts", "dimecres", "dijous", "divendres", "dissabte"];
  }
  monthsOfTheYear() {
    return [
      "gener",
      "febrer",
      "març",
      "abril",
      "maig",
      "juny",
      "juliol",
      "agost",
      "setembre",
      "octubre",
      "novembre",
      "desembre",
    ];
  }

  atReboot() {
    return "Executa una vegada, en iniciar";
  }

  onTheHour() {
    return "en punt";
  }
}
