// Spanish

import { Locale } from "../locale";
import { startsWithRange } from "../localeHelpers";

// A count of 1 takes the singular unit
const isOne = (s?: string) => Number(s) === 1;

export class es implements Locale {
  use24HourTimeFormatByDefault() {
    return true;
  }

  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "Ocurrió un error mientras se generaba la descripción de la expresión. Revise la sintaxis de la expresión de cron.";
  }
  at() {
    return "A las";
  }
  atSpace() {
    return "A las ";
  }
  atX0(s?: string) {
    return startsWithRange(s) ? "%s" : "a las %s";
  }
  atX0MinutesPastTheHour(s?: string) {
    return startsWithRange(s) ? "%s minutos de la hora" : "a los %s minutos de la hora";
  }
  atX0SecondsPastTheMinute(s?: string) {
    return startsWithRange(s) ? "%s segundos del minuto" : "a los %s segundos del minuto";
  }
  betweenX0AndX1() {
    return "entre las %s y las %s";
  }
  commaBetweenDayX0AndX1OfTheMonth() {
    return ", entre los días %s y %s del mes";
  }
  commaEveryDay() {
    return ", cada día";
  }
  commaEveryX0Days() {
    return ", cada %s días";
  }
  commaEveryX0DaysOfTheWeek() {
    return ", cada %s días de la semana";
  }
  commaEveryX0Months() {
    return ", cada %s meses";
  }
  commaOnDayX0OfTheMonth(s?: string) {
    return startsWithRange(s) ? ", los días %s del mes" : ", el día %s del mes";
  }
  commaOnlyInX0(s?: string) {
    return startsWithRange(s) ? ", sólo %s" : ", sólo en %s";
  }
  commaOnlyOnX0(s?: string) {
    return startsWithRange(s) ? ", sólo %s" : ", sólo el %s";
  }
  commaAndOnX0() {
    return ", y el %s";
  }
  commaOnThe() {
    return ", en el ";
  }
  commaOnTheLastDayOfTheMonth() {
    return ", en el último día del mes";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return ", en el último día hábil del mes";
  }
  commaDaysBeforeTheLastDayOfTheMonth(s?: string) {
    return isOne(s) ? ", %s día antes del último día del mes" : ", %s días antes del último día del mes";
  }
  commaOnTheLastX0OfTheMonth() {
    return ", en el último %s del mes";
  }
  commaOnTheX0OfTheMonth() {
    return ", en el %s del mes";
  }
  commaX0ThroughX1() {
    return ", de %s a %s";
  }
  commaAndX0ThroughX1() {
    return ", y de %s a %s";
  }
  everyHour() {
    return "cada hora";
  }
  everyMinute() {
    return "cada minuto";
  }
  everyMinuteBetweenX0AndX1() {
    return "cada minuto entre las %s y las %s";
  }
  everySecond() {
    return "cada segundo";
  }
  everyX0Hours(s?: string) {
    return isOne(s) ? "cada %s hora" : "cada %s horas";
  }
  everyX0Minutes(s?: string) {
    return isOne(s) ? "cada %s minuto" : "cada %s minutos";
  }
  everyX0Seconds(s?: string) {
    return isOne(s) ? "cada %s segundo" : "cada %s segundos";
  }
  fifth() {
    return "quinto";
  }
  first() {
    return "primero";
  }
  firstWeekday() {
    return "primer día hábil";
  }
  fourth() {
    return "cuarto";
  }
  minutesX0ThroughX1PastTheHour() {
    return "del minuto %s al %s pasada la hora";
  }
  second() {
    return "segundo";
  }
  secondsX0ThroughX1PastTheMinute() {
    return "En los segundos %s al %s de cada minuto";
  }
  spaceAnd() {
    return " y";
  }
  spaceX0OfTheMonth() {
    return " %s del mes";
  }
  lastDay() {
    return "el último día";
  }
  third() {
    return "tercer";
  }
  weekdayNearestDayX0() {
    return "día hábil más próximo al %s";
  }
  commaEveryX0Years(s?: string) {
    return isOne(s) ? ", cada %s año" : ", cada %s años";
  }
  commaStartingX0() {
    return ", comenzando %s";
  }
  daysOfTheWeek() {
    return ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  }
  monthsOfTheYear() {
    return [
      "enero",
      "febrero",
      "marzo",
      "abril",
      "mayo",
      "junio",
      "julio",
      "agosto",
      "septiembre",
      "octubre",
      "noviembre",
      "diciembre",
    ];
  }

  atReboot() {
    return "Ejecutar una vez, al iniciar";
  }

  onTheHour() {
    return "en punto";
  }
}
