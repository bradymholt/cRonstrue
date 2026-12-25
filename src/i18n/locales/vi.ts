// English

import { Locale } from "../locale";
export class vi implements Locale {
  use24HourTimeFormatByDefault() {
    return true;
  }

  anErrorOccuredWhenGeneratingTheExpressionD() {
    return "Đã xảy ra lỗi khi tạo mô tả biểu thức. Vui lòng kiểm tra cú pháp biểu thức cron.";
  }
  everyMinute() {
    return "mỗi phút";
  }
  everyHour() {
    return "mỗi giờ";
  }
  atSpace() {
    return "Vào ";
  }
  everyMinuteBetweenX0AndX1() {
    return "Mỗi phút giữa %s và %s";
  }
  at() {
    return "Vào";
  }
  spaceAnd() {
    return " và";
  }
  everySecond() {
    return "mỗi giây";
  }
  everyX0Seconds() {
    return "mỗi %s giây";
  }
  secondsX0ThroughX1PastTheMinute() {
    return "giây %s đến %s của mỗi phút";
  }
  atX0SecondsPastTheMinute() {
    return "tại giây thứ %s của mỗi phút";
  }
  everyX0Minutes() {
    return "mỗi %s phút";
  }
  minutesX0ThroughX1PastTheHour() {
    return "phút %s đến %s của mỗi tiếng";
  }
  atX0MinutesPastTheHour() {
    return "vào %s phút của mỗi tiếng";
  }
  everyX0Hours() {
    return "mỗi %s tiếng";
  }
  betweenX0AndX1() {
    return "giữa %s và %s";
  }
  atX0() {
    return "vào %s";
  }
  commaEveryDay() {
    return ", mỗi ngày";
  }
  commaEveryX0DaysOfTheWeek() {
    return ", mỗi %s ngày trong tuần";
  }
  commaX0ThroughX1() {
    return ", %s đến %s";
  }
  commaAndX0ThroughX1() {
    return ", và %s đến %s";
  }
  first() {
    return "lần đầu tiên của";
  }
  second() {
    return "lần thứ 2 của";
  }
  third() {
    return "lần thứ 3 của";
  }
  fourth() {
    return "lần thứ 4 của";
  }
  fifth() {
    return "lần thứ 5 của";
  }
  commaOnThe() {
    return ", vào ";
  }
  spaceX0OfTheMonth() {
    return " %s trong tháng";
  }
  lastDay() {
    return "ngày cuối cùng";
  }
  commaOnTheLastX0OfTheMonth() {
    return ", vào ngày %s cuối cùng của tháng";
  }
  commaOnlyOnX0() {
    return ", chỉ vào %s";
  }
  commaAndOnX0() {
    return ", và hơn %s";
  }
  commaEveryX0Months() {
    return ", mỗi %s tháng";
  }
  commaOnlyInX0() {
    return ", chỉ trong %s";
  }
  commaOnTheLastDayOfTheMonth() {
    return ", vào ngày cuối cùng của tháng";
  }
  commaOnTheLastWeekdayOfTheMonth() {
    return ", vào ngày làm việc cuối cùng của tháng";
  }
  commaDaysBeforeTheLastDayOfTheMonth() {
    return ", %s ngày trước ngày cuối cùng của tháng";
  }
  commaOnTheWeekdayNearestX0DaysBeforeTheLastDayOfTheMonth() {
    return ", vào ngày làm việc gần nhất với ngày cách ngày cuối cùng của tháng %s ngày";
  }
  commaDaysBeforeTheX0OfTheMonth() {
    return ", %s ngày trước %s của tháng";
  }
  commaDaysAfterTheX0OfTheMonth() {
    return ", %s ngày sau %s của tháng";
  }
  firstWeekday() {
    return "ngày làm việc đầu tiên";
  }
  weekdayNearestDayX0() {
    return "ngày làm việc gần ngày %s nhất";
  }
  commaOnTheX0OfTheMonth() {
    return ", vào %s của tháng";
  }
  commaEveryX0Days() {
    return ", mỗi %s ngày";
  }
  commaBetweenDayX0AndX1OfTheMonth() {
    return ", giữa ngày %s và %s trong tháng";
  }
  commaOnDayX0OfTheMonth() {
    return ", vào ngày %s trong tháng";
  }
  commaEveryHour() {
    return ", mỗi tiếng";
  }
  commaEveryX0Years() {
    return ", mỗi %s năm";
  }
  commaStartingX0() {
    return ", bắt đầu %s";
  }
  daysOfTheWeek() {
    return ["Chủ nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
  }
  monthsOfTheYear() {
    return [
      "Tháng 1",
      "Tháng 2",
      "Tháng 3",
      "Tháng 4",
      "Tháng 5",
      "Tháng 6",
      "Tháng 7",
      "Tháng 8",
      "Tháng 9",
      "Tháng 10",
      "Tháng 11",
      "Tháng 12",
    ];
  }

  atReboot() {
    return "Chạy một lần, khi khởi động";
  }

  onTheHour() {
    return "đúng giờ";
  }
}
