// French

import { Locale } from "../locale";
import { startsWithRange } from "../localeHelpers";

// A count of 1 takes the singular unit
const isOne = (s?: string) => Number(s) === 1;

export class fr implements Locale {
  conciseVerbosityReplacements() {
    return {
      "de le": "du",
    };
  }

  use24HourTimeFormatByDefault() {
    return true;
  }

  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "Une erreur est survenue en générant la description de l'expression cron. Vérifiez sa syntaxe.";
  }
  everyMinute() {
    return "toutes les minutes";
  }
  everyHour() {
    return "toutes les heures";
  }
  atSpace() {
    return "À ";
  }
  everyMinuteBetweenX0AndX1() {
    return "Toutes les minutes entre %s et %s";
  }
  at() {
    return "À";
  }
  spaceAnd() {
    return " et";
  }
  everySecond() {
    return "toutes les secondes";
  }
  everyX0Seconds() {
    return "toutes les %s secondes";
  }
  secondsX0ThroughX1PastTheMinute() {
    return "les secondes entre %s et %s après la minute";
  }
  atX0SecondsPastTheMinute(s?: string) {
    return isOne(s) ? "%s seconde après la minute" : "%s secondes après la minute";
  }
  everyX0Minutes() {
    return "toutes les %s minutes";
  }
  minutesX0ThroughX1PastTheHour() {
    return "les minutes entre %s et %s après l'heure";
  }
  atX0MinutesPastTheHour(s?: string) {
    return isOne(s) ? "%s minute après l'heure" : "%s minutes après l'heure";
  }
  everyX0Hours() {
    return "toutes les %s heures";
  }
  betweenX0AndX1() {
    return "de %s à %s";
  }
  atX0() {
    return "%s";
  }
  commaEveryDay() {
    return ", tous les jours";
  }
  commaEveryX0DaysOfTheWeek() {
    return ", tous les %s jours de la semaine";
  }
  commaX0ThroughX1() {
    return ", de %s à %s";
  }
  commaAndX0ThroughX1() {
    return ", et de %s à %s";
  }
  first() {
    return "premier";
  }
  second() {
    return "second";
  }
  third() {
    return "troisième";
  }
  fourth() {
    return "quatrième";
  }
  fifth() {
    return "cinquième";
  }
  commaOnThe() {
    return ", le ";
  }
  spaceX0OfTheMonth() {
    return " %s du mois";
  }
  lastDay() {
    return "le dernier jour";
  }
  commaOnTheLastX0OfTheMonth() {
    return ", le dernier %s du mois";
  }
  commaOnlyOnX0(s?: string) {
    return startsWithRange(s) ? ", uniquement %s" : ", uniquement le %s";
  }
  commaAndOnX0() {
    return ", et %s";
  }
  commaEveryX0Months() {
    return ", tous les %s mois";
  }
  commaOnlyInX0(s?: string) {
    return startsWithRange(s) ? ", uniquement %s" : ", uniquement en %s";
  }
  commaOnTheLastDayOfTheMonth() {
    return ", le dernier jour du mois";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return ", le dernier jour ouvrable du mois";
  }
  commaDaysBeforeTheLastDayOfTheMonth(s?: string) {
    return isOne(s) ? ", %s jour avant le dernier jour du mois" : ", %s jours avant le dernier jour du mois";
  }
  firstWeekday() {
    return "premier jour ouvrable";
  }
  weekdayNearestDayX0() {
    return "jour ouvrable le plus proche du %s";
  }
  commaOnTheX0OfTheMonth() {
    return ", le %s du mois";
  }
  commaEveryX0Days() {
    return ", tous les %s jours";
  }
  commaBetweenDayX0AndX1OfTheMonth() {
    return ", du %s au %s du mois";
  }
  commaOnDayX0OfTheMonth(s?: string) {
    return startsWithRange(s) ? ", les jours %s du mois" : ", le %s du mois";
  }
  commaEveryHour() {
    return ", chaque heure";
  }
  commaEveryX0Years() {
    return ", tous les %s ans";
  }
  // No longer used?
  commaDaysX0ThroughX1() {
    return ", du %s au %s";
  }
  commaStartingX0() {
    return ", à partir de %s";
  }
  daysOfTheWeek() {
    return ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  }
  monthsOfTheYear() {
    return [
      "janvier",
      "février",
      "mars",
      "avril",
      "mai",
      "juin",
      "juillet",
      "août",
      "septembre",
      "octobre",
      "novembre",
      "décembre",
    ];
  }

  atReboot() {
    return "Exécuter une fois, au démarrage";
  }

  onTheHour() {
    return "à l'heure pile";
  }
}
