// Portuguese

import { Locale } from "../locale";
import { startsWithRange } from "../localeHelpers";

// A count of 1 takes the singular unit
const isOne = (s?: string) => Number(s) === 1;

export class pt_BR implements Locale {
  use24HourTimeFormatByDefault() {
    return true;
  }
  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "Ocorreu um erro ao gerar a descrição da expressão Cron.";
  }
  at() {
    return "às";
  }
  atSpace() {
    return "às ";
  }
  atX0(s?: string) {
    return startsWithRange(s) ? "%s" : "Às %s";
  }
  atX0MinutesPastTheHour(s?: string) {
    return startsWithRange(s) ? "%s minutos da hora" : "aos %s minutos da hora";
  }
  atX0SecondsPastTheMinute(s?: string) {
    return startsWithRange(s) ? "%s segundos do minuto" : "aos %s segundos do minuto";
  }
  betweenX0AndX1() {
    return "entre %s e %s";
  }
  commaBetweenDayX0AndX1OfTheMonth() {
    return ", entre os dias %s e %s do mês";
  }
  commaEveryDay() {
    return ", a cada dia";
  }
  commaEveryX0Days() {
    return ", a cada %s dias";
  }
  commaEveryX0DaysOfTheWeek() {
    return ", a cada %s dias da semana";
  }
  commaEveryX0Months() {
    return ", a cada %s meses";
  }
  commaOnDayX0OfTheMonth(s?: string) {
    return startsWithRange(s) ? ", nos dias %s do mês" : ", no dia %s do mês";
  }
  commaOnlyInX0(s?: string) {
    return startsWithRange(s) ? ", somente %s" : ", somente em %s";
  }
  commaOnlyOnX0(s?: string) {
    return startsWithRange(s) ? ", somente %s" : ", somente de %s";
  }
  commaAndOnX0() {
    return ", e de %s";
  }
  commaOnThe(s?: string, day?: string) {
    return day === "6" || day === "0" ? ", no" : ", na ";
  }
  commaOnTheLastDayOfTheMonth() {
    return ", no último dia do mês";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return ", no último dia útil do mês";
  }
  commaDaysBeforeTheLastDayOfTheMonth(s?: string) {
    return isOne(s) ? ", %s dia antes do último dia do mês" : ", %s dias antes do último dia do mês";
  }
  commaOnTheWeekdayNearestX0DaysBeforeTheLastDayOfTheMonth(s?: string) {
    return isOne(s)
      ? ", no dia útil mais próximo de %s dia antes do último dia do mês"
      : ", no dia útil mais próximo de %s dias antes do último dia do mês";
  }
  commaOnTheLastX0OfTheMonth(s?: string) {
    return s === "6" || s === "0" ? ", no último %s do mês" : ", na última %s do mês";
  }
  commaOnTheX0OfTheMonth() {
    return ", no %s do mês";
  }
  commaDaysBeforeTheX0OfTheMonth(s?: string) {
    return isOne(s) ? ", %s dia antes do %s do mês" : ", %s dias antes do %s do mês";
  }
  commaDaysAfterTheX0OfTheMonth(s?: string) {
    return isOne(s) ? ", %s dia depois do %s do mês" : ", %s dias depois do %s do mês";
  }
  commaX0ThroughX1() {
    return ", de %s a %s";
  }
  commaAndX0ThroughX1() {
    return ", e de %s a %s";
  }
  everyHour() {
    return "a cada hora";
  }
  everyMinute() {
    return "a cada minuto";
  }
  everyMinuteBetweenX0AndX1() {
    return "a cada minuto entre %s e %s";
  }
  everySecond() {
    return "a cada segundo";
  }
  everyX0Hours(s?: string) {
    return isOne(s) ? "a cada %s hora" : "a cada %s horas";
  }
  everyX0Minutes(s?: string) {
    return isOne(s) ? "a cada %s minuto" : "a cada %s minutos";
  }
  everyX0Seconds(s?: string) {
    return isOne(s) ? "a cada %s segundo" : "a cada %s segundos";
  }
  fifth(s?: string) {
    return s === "6" || s === "0" ? "quinto" : "quinta";
  }
  first(s?: string) {
    return s === "6" || s === "0" ? "primeiro" : "primeira";
  }
  firstWeekday() {
    return "primeiro dia útil";
  }
  fourth(s?: string) {
    return s === "6" || s === "0" ? "quarto" : "quarta";
  }
  minutesX0ThroughX1PastTheHour() {
    return "do minuto %s até %s de cada hora";
  }
  second(s?: string) {
    return s === "6" || s === "0" ? "segundo" : "segunda";
  }
  secondsX0ThroughX1PastTheMinute() {
    return "No segundo %s até %s de cada minuto";
  }
  spaceAnd() {
    return " e";
  }
  spaceX0OfTheMonth() {
    return " %s do mês";
  }
  lastDay() {
    return "o último dia";
  }
  third(s?: string) {
    return s === "6" || s === "0" ? "terceiro" : "terceira";
  }
  weekdayNearestDayX0() {
    return "dia útil mais próximo do dia %s";
  }
  commaEveryX0Years(s?: string) {
    return isOne(s) ? ", a cada %s ano" : ", a cada %s anos";
  }
  commaStartingX0() {
    return ", iniciando %s";
  }
  daysOfTheWeek() {
    return ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
  }
  monthsOfTheYear() {
    return [
      "janeiro",
      "fevereiro",
      "março",
      "abril",
      "maio",
      "junho",
      "julho",
      "agosto",
      "setembro",
      "outubro",
      "novembro",
      "dezembro",
    ];
  }

  atReboot() {
    return "Executar uma vez, na inicialização";
  }

  onTheHour() {
    return "na hora certa";
  }
}
