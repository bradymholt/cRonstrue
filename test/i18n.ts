import "mocha";
import cronstrue from "../src/cronstrue-i18n";
import { assert } from "chai";
import * as allLocales from "../src/i18n/allLocales";

describe("i18n", function () {
  describe("de", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "de" }), "Jede Minute");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "de" }),
        "Alle 5 Minuten, zwischen 15:00 und 15:59, Montag bis Freitag",
      );
    });

    it("* * * * 1,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "de" }),
        "Jede Minute, nur jeden Montag und am letzten Freitag des Monats",
      );
    });

    it("* * * * 1#2,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "de" }),
        "Jede Minute, am zweiten Montag des Monats und am letzten Freitag des Monats",
      );
    });

    it("* * * * 1,3#2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "de" }),
        "Jede Minute, nur jeden Montag und am zweiten Mittwoch des Monats",
      );
    });

    it("0 0 L,15 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "de" }),
        "Um 00:00, an Tag 15 des Monats und am letzten Tag des Monats",
      );
    });

    it("0 0 1,L-3 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "de" }),
        "Um 00:00, an Tag 1 des Monats und 3 Tage vor dem letzten Tag des Monats",
      );
    });

    it("0 * 31 * 1-5", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "de", logicalAndDayFields: true }),
        "Jede Stunde, an Tag 31 des Monats, Montag bis Freitag",
      );
    });

    it("0 * 31 * 1-5/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "de" }),
        "Jede Stunde, an Tag 31 des Monats, und alle 2 Tage der Woche, Montag bis Freitag",
      );
    });

    it("0 12 10 * */2,1", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "de" }),
        "Um 12:00, an Tag 10 des Monats, und alle 2 Tage der Woche und jeden Montag",
      );
    });

    it("0 0 15 * 2/1,4", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "de" }),
        "Um 00:00, an Tag 15 des Monats, und Dienstag bis Samstag und jeden Donnerstag",
      );
    });

    it("0 12 15 * 1,3#2,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "de" }),
        "Um 12:00, an Tag 15 des Monats, und jeden Montag und am zweiten Mittwoch des Monats und am letzten Freitag des Monats",
      );
    });
  });

  describe("es", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "es" }), "Cada minuto");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "es" }),
        "Cada 5 minutos, entre las 15:00 y las 15:59, de lunes a viernes",
      );
    });
  });

  describe("fr", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "fr" }), "Toutes les minutes");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "fr" }),
        "Toutes les 5 minutes, de 15:00 à 15:59, de lundi à vendredi",
      );
    });
  });

  describe("it", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "it" }), "Ogni minuto");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "it" }),
        "Ogni 5 minuti, tra le 15:00 e le 15:59, lunedì al venerdì",
      );
    });
  });

  describe("id", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "id" }), "Setiap menit");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "id" }),
        "Setiap 5 menit, diantara 15:00 dan 15:59, Senin sampai Jumat",
      );
    });

    it("0 9 * * */2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "id" }),
        "Pada 09:00, setiap 2 hari dalam seminggu",
      );
    });

    it("0 0 1 */3 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "id" }),
        "Pada 00:00, pada hari 1 dalam sebulan, setiap 3 bulan",
      );
    });
  });

  describe("sw", function () {
    it("0 0 */3 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "sw" }), "Kwa 00:00, kila siku 3");
    });

    it("15 */5 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "sw" }),
        "Sekunde 15 baada ya dakika, kila dakika 5",
      );
    });
  });

  describe("nb", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "nb" }), "Hvert minutt");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "nb", use24HourTimeFormat: true }),
        "Hvert 5 minutt, mellom 15:00 og 15:59, mandag til og med fredag",
      );
    });

    it("0 5 1/1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "nb", use24HourTimeFormat: true }),
        "Kl.05:00",
      );
    });

    it("15 11 * 1/1 MON#1", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "nb", use24HourTimeFormat: true }),
        "Kl.11:15, på første mandag i måneden",
      );
    });

    it("15 11 * 1/5 MON#1", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "nb", use24HourTimeFormat: true }),
        "Kl.11:15, på første mandag i måneden, hver 5 måned",
      );
    });

    it("0 7 * * MON,TUE,THU,FRI,SUN", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "nb", use24HourTimeFormat: true }),
        "Kl.07:00, på mandag, tirsdag, torsdag, fredag, og søndag",
      );
    });
  });

  describe("sv", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "sv" }), "Varje minut");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "sv" }),
        "Var 5 minut, mellan 15:00 och 15:59, måndag till fredag",
      );
    });

    it("0 12 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "sv" }), "Kl 12:00");
    });

    it("0 15 10 ? * 6#3", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "sv" }),
        "Kl 10:15, den tredje lördagen av månaden",
      );
    });

    it("0 0 15 ? * MON *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "sv" }), "Kl 15:00, varje måndag");
    });
  });

  describe("nl", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "nl" }), "Elke minuut");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "nl" }),
        "Elke 5 minuten, tussen 15:00 en 15:59, maandag t/m vrijdag",
      );
    });
  });

  describe("pl", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "pl" }), "Co minutę");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pl" }),
        "Co 5 minut, od 15:00 do 15:59, od poniedziałek do piątek",
      );
    });
  });
  describe("pt_BR", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }), "A cada minuto");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "A cada 5 minutos, entre 15:00 e 15:59, de segunda-feira a sexta-feira",
      );
    });

    it("*/5 15 * * MON-FRI,SUN", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "A cada 5 minutos, entre 15:00 e 15:59, somente de segunda-feira a sexta-feira e domingo",
      );
    });

    it("45 10 * * 6#2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 10:45, no segundo sábado do mês",
      );
    });

    it("45 10 * * 0#3", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 10:45, no terceiro domingo do mês",
      );
    });

    it("45 10 * * 1#3", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 10:45, na terceira segunda-feira do mês",
      );
    });

    it("0 0 15W-2 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 00:00, 2 dias antes do dia útil mais próximo do dia 15 do mês",
      );
    });

    it("0 0 15W+2 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 00:00, 2 dias depois do dia útil mais próximo do dia 15 do mês",
      );
    });

    it("0 0 1W+1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 00:00, 1 dia depois do primeiro dia útil do mês",
      );
    });

    it("0 0 L-3W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 00:00, no dia útil mais próximo de 3 dias antes do último dia do mês",
      );
    });

    it("0 0 L-1W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 00:00, no dia útil mais próximo de 1 dia antes do último dia do mês",
      );
    });

    it("0 0 L-3 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 00:00, 3 dias antes do último dia do mês",
      );
    });

    it("0 0 L-1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 00:00, 1 dia antes do último dia do mês",
      );
    });
  });

  describe("pt_PT", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "pt_PT" }), "A cada minuto");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_PT" }),
        "A cada 5 minutos, entre 15:00 e 15:59, de segunda-feira a sexta-feira",
      );
    });

    it("45 10 * * 6#2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 10:45, no segundo sábado do mês",
      );
    });

    it("45 10 * * 0#3", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 10:45, no terceiro domingo do mês",
      );
    });

    it("45 10 * * 1#3", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_BR" }),
        "Às 10:45, na terceira segunda-feira do mês",
      );
    });

    it("0 0 15W-2 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_PT" }),
        "Às 00:00, 2 dias antes do dia útil mais próximo do dia 15 do mês",
      );
    });

    it("0 0 15W+2 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_PT" }),
        "Às 00:00, 2 dias depois do dia útil mais próximo do dia 15 do mês",
      );
    });

    it("0 0 1W+1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_PT" }),
        "Às 00:00, 1 dia depois do primeiro dia útil do mês",
      );
    });

    it("0 0 L-3W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_PT" }),
        "Às 00:00, no dia útil mais próximo de 3 dias antes do último dia do mês",
      );
    });

    it("0 0 L-1W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_PT" }),
        "Às 00:00, no dia útil mais próximo de 1 dia antes do último dia do mês",
      );
    });

    it("0 0 L-3 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_PT" }),
        "Às 00:00, 3 dias antes do último dia do mês",
      );
    });

    it("0 0 L-1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "pt_PT" }),
        "Às 00:00, 1 dia antes do último dia do mês",
      );
    });
  });

  describe("ro", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ro" }), "În fiecare minut");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ro" }),
        "La fiecare 5 minute, între 15:00 și 15:59, de luni până vineri",
      );
    });

    it("*/30 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ro" }), "La fiecare 30 de minute");
    });

    it("*/20 * * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ro" }), "La fiecare 20 de secunde");
    });

    it("0 */20 * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ro" }),
        "Fix la oră, la fiecare 20 de ore",
      );
    });

    it("0 0 */20 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ro" }), "La 00:00, la fiecare 20 de zile");
    });

    it("0 0 L-20 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ro" }),
        "La 00:00, 20 de zile înainte de ultima zi a lunii",
      );
    });

    it("0 0 0 1 1 ? */100", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ro" }),
        "La 00:00, în ziua 1 a lunii, doar în ianuarie, o dată la 100 de ani",
      );
    });

    it("0 0 0 1 1 ? */101", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ro" }),
        "La 00:00, în ziua 1 a lunii, doar în ianuarie, o dată la 101 ani",
      );
    });

    it("0 9 1W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ro" }),
        "La 09:00, în prima zi lucrătoare a lunii",
      );
    });

    it("0 9 15W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ro" }),
        "La 09:00, în cea mai apropiată zi lucrătoare de ziua 15 a lunii",
      );
    });
  });

  describe("ru", function () {
    [
      ["0 0 * */2 *", "В 00:00, каждые 2 месяца"],
      ["0 0 1 */3 *", "В 00:00, в 1 число месяца, каждые 3 месяца"],
      ["0 0 * 1,*/2 *", "В 00:00, только январь и каждые 2 месяца"],
    ].forEach(([expression, expected]) => {
      it(expression, function () {
        assert.equal(cronstrue.toString(expression, { locale: "ru" }), expected);
      });
    });

    it("0 * 31 * 1-5/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ru" }),
        "Каждый час, в 31 число месяца и каждые 2 дня недели, с понедельника по пятницу",
      );
    });

    it("0 12 10 * */2,1", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ru" }),
        "В 12:00, в 10 число месяца и каждые 2 дня недели и понедельник",
      );
    });

    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ru" }), "Каждую минуту");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ru" }),
        "Каждые 5 минут, с 15:00 по 15:59, с понедельника по пятницу",
      );
    });

    it("* * * * */31", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ru" }),
        "Каждую минуту, каждый 31 день недели",
      );
    });

    it("0 0 * * 1L,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ru" }),
        "В 00:00, в последний понедельник и пятницу месяца",
      );
    });
  });

  describe("tr", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "tr" }), "Her dakika");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "tr" }),
        "Her 5 dakikada bir, 15:00 ile 15:59 arasında, Pazartesi ile Cuma arasında",
      );
    });

    it("@reboot", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "tr" }), "Başlangıçta bir kez çalıştır");
    });
  });

  describe("uk", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "uk" }), "Щохвилини");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "uk" }),
        "Кожні 5 хвилин, між 15:00 та 15:59, понеділок по п'ятниця",
      );
    });

    // uk does not start a day with its "та", so a list with a step that starts with a step or a range gets the "та"
    it("0 0 15 * */2,1-2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "uk" }),
        "О 00:00, на 15 день місяця, та кожен 2 день тижня та понеділок по вівторок",
      );
    });

    it("0 0 15 * 1-2,*/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "uk" }),
        "О 00:00, на 15 день місяця, та понеділок по вівторок та кожен 2 день тижня",
      );
    });
  });

  describe("zh_CN", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "zh_CN" }), "每分钟");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "zh_CN" }),
        "每隔 5 分钟, 在 下午 03:00 和 下午 03:59 之间, 星期一至星期五",
      );
    });

    it("has no doubled spaces around day numbers", function () {
      const cases: [string, string][] = [
        ["0 0 15 * *", "在00:00, 限每月 15 号"],
        ["0 0 1,15 * *", "在00:00, 限每月 1 号 和 15 号"],
        ["0 0 1,2,3 * *", "在00:00, 限每月 1 号, 2 号, 和 3 号"],
        ["0 0 1-10 * *", "在00:00, 限每月的 1 号 至 10 号 之间"],
        ["0 0 1-5,10 * *", "在00:00, 限每月 1 号 至 5 号 和 10 号"],
        ["0 0 5,1-3 * *", "在00:00, 限每月 5 号 和 1 号 至 3 号"],
        ["0 0 3-5,*/7 * *", "在00:00, 限每月的 3 号 至 5 号 之间 和 每隔 7 天"],
      ];
      for (const [expression, expected] of cases) {
        assert.equal(cronstrue.toString(expression, { locale: "zh_CN", use24HourTimeFormat: true }), expected);
      }
    });
  });

  describe("zh_TW", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "zh_TW" }), "每分鐘");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "zh_TW" }),
        "每 5 分鐘, 在 15:00 和 15:59 之間, 星期一 到 星期五",
      );
    });

    it("0 12 1,15 */2 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "zh_TW" }),
        "在 12:00, 每月的 1 號 和 15 號, 每 2 個月",
      );
    });

    it("0 12 1-10 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "zh_TW" }),
        "在 12:00, 在每月的 1 號 和 10 號 之間",
      );
    });

    it("0 12 15W * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "zh_TW" }),
        "在 12:00, 每月的最接近 15 號的工作日",
      );
    });

    it("0 12 * * 5#2,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "zh_TW" }),
        "在 12:00, 在每月第二個 星期五 和 每月的最後一個 星期五",
      );
    });
  });

  describe("he", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "he" }), "כל דקה");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "he" }),
        "כל 5 דקות, 15:00 עד 15:59, יום שני עד יום שישי",
      );
    });
  });

  describe("da", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "da" }), "Hvert minut");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "da" }),
        "Hvert 5. minut, mellem 15:00 og 15:59, mandag til og med fredag",
      );
    });

    it("0 3 * * 4", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "da" }), "Kl 03:00, på enhver torsdag");
    });

    it("0 3 * * 4,5", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "da" }),
        "Kl 03:00, på enhver torsdag og fredag",
      );
    });
  });

  describe("fa", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "fa" }), "هر دقیقه");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "fa" }),
        "هر 5 دقیقه, بین 15:00 و 15:59, دوشنبه تا جمعه",
      );
    });
  });

  describe("tg", function () {
    [
      ["0 0 * */2 *", "Дар 00:00, ҳар 2 моҳ"],
      ["0 0 1 */3 *", "Дар 00:00, дар рӯзи 1-и моҳ, ҳар 3 моҳ"],
      ["0 0 * 1,*/2 *", "Дар 00:00, танҳо январ ва ҳар 2 моҳ"],
    ].forEach(([expression, expected]) => {
      it(expression, function () {
        assert.equal(cronstrue.toString(expression, { locale: "tg" }), expected);
      });
    });

    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "tg" }), "Ҳар дақиқа");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "tg" }),
        "Ҳар 5 дақиқа, аз 15:00 то 15:59, аз душанбе то ҷумъа",
      );
    });

    it("0 0 L * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "tg" }), "Дар 00:00, дар рӯзи охирини моҳ");
    });
  });

  describe("sl", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "sl" }), "Vsako minuto");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "sl" }),
        "Vsakih 5 minut, od 15:00 do 15:59, od Ponedeljek do Petek",
      );
    });

    it("*/5 * L JAN *", function () {
      // Last day of month takes no value, so the phrase reads "zadnji dan",
      // matching the sibling commaOnTheLastWeekdayOfTheMonth ("zadnji delovni dan").
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "sl" }),
        "Vsakih 5 minut, zadnji dan v mesecu, samo v januar",
      );
    });
  });

  describe("ca", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ca" }), "Cada minut");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ca" }),
        "Cada 5 minuts, entre les 15:00 i les 15:59, de dilluns a divendres",
      );
    });
  });

  describe("ja", function () {
    it("0 0 14 */30 * *", function () {
      // Day-of-month step is scoped to a single month, matching the day-of-week
      // step which already reads "週のうち %s 日ごと".
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ja" }),
        "次において実施14:00、月のうち 30 日ごと",
      );
    });

    it("0 0 1-5,15 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ja" }),
        "次において実施00:00、月の 1 から 5 までと 15 日目",
      );
    });

    it("0 0 * 3/2 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ja" }),
        "次において実施00:00、2 か月ごと、3月 から 12月 まで",
      );
    });

    it("0 0 5/5 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ja" }),
        "次において実施00:00、月のうち 5 日ごと、月の 5 日目 に開始",
      );
    });

    // Every part after the time starts with "、", like the other parts of this locale do
    [
      ["0 0 * * 1", "次において実施00:00、月曜日 にのみ"],
      ["0 0 * 1 *", "次において実施00:00、1月 でのみ"],
      ["0 0 1 1 * 2026", "次において実施00:00、月の 1 日目、1月 でのみ、2026 でのみ"],
      ["0 0 L * *", "次において実施00:00、月の最終日に"],
      ["0 0 L-2 * *", "次において実施00:00、月の最終日の 2 日前"],
      ["0 0 L-2 1 *", "次において実施00:00、月の最終日の 2 日前、1月 でのみ"],
      ["0 0 LW * *", "次において実施00:00、月の最後の平日に"],
      ["0 0 15W * *", "次において実施00:00、月の 15 日の直近の平日 に"],
      ["0 0 * * 5L", "次において実施00:00、月の最後の 金曜日 に"],
      ["0 0 * * 1#2", "次において実施00:00、月のうち 2 番目 月曜日"],
    ].forEach(([expression, expected]) => {
      it(expression, function () {
        assert.equal(cronstrue.toString(expression, { locale: "ja" }), expected);
      });
    });
  });

  describe("ko", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ko" }), "1분마다");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ko" }),
        "5분마다, 오후 03:00부터 오후 03:59까지, 월요일부터 금요일까지",
      );
    });

    it("0-10 11 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ko" }), "매분 오전 11:00~오전 11:10");
    });

    it("23 12 15 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ko" }), "오후 12:23, 매월 15일");
    });

    it("0 9 * * 1-5", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ko" }),
        "오전 09:00, 월요일부터 금요일까지",
      );
    });

    it("0,22,24,26,28 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ko" }), "0, 22, 24, 26, 28분");
    });

    it("30 6,14 * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ko" }), "오전 06:30, 오후 02:30");
    });

    it("* * * * MON#3", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ko" }), "1분마다, 매월 세 번째 월요일");
    });

    it("* * LW * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ko" }), "1분마다, 매월 마지막 평일");
    });

    it("0 0 12 * * ? 2026", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ko" }), "오후 12:00, 2026년에만");
    });

    it("0 0 12 * * ? 2026-2028", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ko" }),
        "오후 12:00, 2026년부터 2028년까지",
      );
    });

    it("0 0 12 * * ? 2026/2", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ko" }),
        "오후 12:00, 2년마다, 2026년부터 9999년까지",
      );
    });
  });

  describe("hu", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "hu" }), "Minden percben");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "hu" }),
        "Minden 5. percben, 15:00 és 15:59 között, hétfő - péntek",
      );
    });
  });

  describe("af", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "af" }), "Elke minuut");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "af" }),
        "Elke 5 minute, tussen 15:00 en 15:59, Maandag deur na Vrydag",
      );
    });
  });

  describe("th", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "th" }), "ทุกๆ นาที");
    });

    it("0 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "th" }), "ทุกๆ ชั่วโมง");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "th" }),
        "ทุกๆ 5 นาที, ระหว่าง 03:00 PM ถึง 03:59 PM, วันจันทร์ ถึง วันศุกร์",
      );
    });

    it("15 14 1 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "th" }), "เมื่อ 02:15 PM, ในวัน 1 ของเดือน");
    });
  });
  describe("ar", function () {
    it("0 0 L-3,L-1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ar" }),
        "00:00، 3 أيام قبل آخر يوم من الشهر و 1 أيام قبل آخر يوم من الشهر",
      );
    });

    it("0 0 * * 1,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ar" }),
        "00:00، الإثنين فقط و في آخر الجمعة من الشهر",
      );
    });

    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "ar" }), "كل دقيقة");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ar" }),
        "كل 5 دقائق, بين 15:00 و 15:59، الإثنين حتى الجمعة",
      );
    });

    it("0 0 1-5,15 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ar" }),
        "00:00، في اليوم 1 حتى 5 و 15 من الشهر",
      );
    });

    it("0 0 * * 1,3-5", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ar" }),
        "00:00، الإثنين و الأربعاء حتى الجمعة فقط",
      );
    });

    it("0 0 * 3/2 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ar" }),
        "00:00، كل 2 أشهر، مارس حتى ديسمبر",
      );
    });

    it("0 0 5/5 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "ar" }),
        "00:00، كل 5 أيام، بداية من في اليوم 5 من الشهر",
      );
    });
  });

  describe("my", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "my" }), "Setiap minit");
    });

    it("0 * * * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "my", use24HourTimeFormat: true }),
        "Setiap jam",
      );
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "my", use24HourTimeFormat: true }),
        "Setiap 5 minit, antara 15:00 dan 15:59, Isnin hingga Jumaat",
      );
    });

    it("0 5 1/1 * *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "my", use24HourTimeFormat: true }),
        "Pada 05:00",
      );
    });

    it("15 11 * 1/5 MON", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "my", use24HourTimeFormat: true }),
        "Pada 11:15, hanya pada Isnin, setiap bulan 5",
      );
    });

    it("0 7 * * MON,TUE,THU,FRI,SUN", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "my", use24HourTimeFormat: true }),
        "Pada 07:00, hanya pada Isnin, Selasa, Khamis, Jumaat, dan Ahad",
      );
    });
  });

  describe("bg", function () {
    [
      ["0 0 * */2 *", "В 00:00, всеки 2 месеца"],
      ["0 0 1 */3 *", "В 00:00, на 1-во число от месеца, всеки 3 месеца"],
      ["0 0 * 1,*/2 *", "В 00:00, януари и всеки 2 месеца"],
      ["0 0 1W * *", "В 00:00, на първият делничен ден от месеца"],
      ["0 0 15W * *", "В 00:00, на най-близкият делничен ден до 15 число от месеца"],
      ["0 0 * * 6L", "В 00:00, в последната събота от месеца"],
      ["0 0 * * 1#1", "В 00:00, първият понеделник на месеца"],
      ["0 0 * * 4#4", "В 00:00, четвъртият четвъртък на месеца"],
      ["5,10 * * * *", "5 и 10-та минута"],
    ].forEach(([expression, expected]) => {
      it(expression, function () {
        assert.equal(cronstrue.toString(expression, { locale: "bg" }), expected);
      });
    });

    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "bg" }), "Всяка минута");
    });
    it("0 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "bg" }), "Всеки час");
    });
    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "bg" }),
        "Всеки 5 минути, от 15:00 до 15:59, от понеделник до петък",
      );
    });
    it("0 0 * * 1L,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "bg" }),
        "В 00:00, в последният понеделник и петък от месеца",
      );
    });
    it("0 0 * * 1-2L,5L", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "bg" }),
        "В 00:00, в последният от понеделник до вторник и петък от месеца",
      );
    });
  });

  describe("be", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "be" }), "Кожную хвіліну");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "be" }),
        "Кожныя 5 хвілін, з 03:00 PM па 03:59 PM, панядзелак па пятніца",
      );
    });
  });

  describe("hr", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "hr" }), "Svaku minutu");
    });

    it("0 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "hr" }), "Svaki sat");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "hr" }),
        "Svakih 5 minuta, između 15:00 i 15:59, od Ponedjeljak do Petak",
      );
    });
  });

  describe("sr", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "sr" }), "Svakog minuta");
    });

    it("0 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "sr" }), "Svaki sat");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "sr" }),
        "Svakih 5 minuta, između 15:00 i 15:59, od Ponedeljak do Petak",
      );
    });
  });

  describe("az", function () {
    it("* * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "az" }), "Hər dəqiqə");
    });

    it("0 * * * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "az" }), "Hər saat");
    });

    it("*/5 15 * * MON-FRI", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "az" }),
        "Hər 5 dəqiqədən bir, saat 15:00 ilə 15:59 arasında, bazar ertəsindən cüməyə qədər",
      );
    });

    // The ordinal suffix follows vowel harmony, so it is not the same for every number.
    it("0 0 3 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "az" }), "Saat 00:00, ayın 3-cü günü");
    });

    it("0 0 9 * *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "az" }), "Saat 00:00, ayın 9-cu günü");
    });

    it("23 12 * JAN-MAR *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "az" }),
        "Saat 12:23, yanvardan marta qədər",
      );
    });
  });

  describe("vi", function () {
    it("0 9 * */3 *", function () {
      assert.equal(cronstrue.toString(this.test?.title as string, { locale: "vi" }), "Vào 09:00, mỗi 3 tháng");
    });

    it("0 9 * 2,3-9/2 *", function () {
      assert.equal(
        cronstrue.toString(this.test?.title as string, { locale: "vi" }),
        "Vào 09:00, chỉ trong Tháng 2 và mỗi 2 tháng, Tháng 3 đến Tháng 9",
      );
    });
  });

  describe("hi", function () {
    [
      ["* * * * *", "हर मिनट"],
      ["30 8 * * *", "08:30 AM पर"],
      ["0 9,18 * * *", "09:00 AM और 06:00 PM पर"],
      // the larger unit comes first: weekday, hours, minutes
      ["*/5 15 * * MON-FRI", "सोमवार से शुक्रवार तक 03:00 PM और 03:59 PM के बीच हर 5 मिनट में"],
      ["*/5 8,10 * * *", "08:00 AM से 08:59 AM तक और 10:00 AM से 10:59 AM तक हर 5 मिनट में"],
      ["0 */2 * * *", "हर 2 घंटे में घंटा शुरू होते ही"],
      ["30 8 * * 1,3", "केवल सोमवार और बुधवार को 08:30 AM पर"],
      ["0 9 * * 5#1", "महीने के पहले शुक्रवार को 09:00 AM पर"],
      ["0 9 * * 5L", "महीने के आखिरी शुक्रवार को 09:00 AM पर"],
      ["0 0 25 12 *", "महीने की 25 तारीख को केवल दिसंबर में 12:00 AM पर"],
      ["0 0 1 */3 *", "महीने की 1 तारीख को हर 3 महीने में 12:00 AM पर"],
      ["0 0 * 1-3 *", "जनवरी से मार्च तक 12:00 AM पर"],
      // a start or a range comes before its step
      ["5/15 * * * *", "घंटा शुरू होने के 5 मिनट बाद हर 15 मिनट में"],
      ["5,0/20 * * * *", "घंटा शुरू होने के 5 मिनट बाद और घंटा शुरू होते ही हर 20 मिनट में"],
      ["0 5/2 * * *", "05:00 AM से हर 2 घंटे में घंटा शुरू होते ही"],
      ["0 0 3/5 * *", "महीने की 3 तारीख से हर 5 दिन में 12:00 AM पर"],
      ["0 9 * * 1-5/2", "सोमवार से शुक्रवार तक हर 2 दिन में 09:00 AM पर"],
      // "केवल" (only), "को" (on) and "में" (in) are dropped before "से" (from)
      ["0 0 ? * 6/1,2", "शनिवार से और केवल मंगलवार को 12:00 AM पर"],
      ["0 0 ? 12/1,5 *", "दिसंबर से और केवल मई में 12:00 AM पर"],
      ["0 0 0 * * * 9999/1,2026", "9999 से हर 1 साल में और केवल 2026 में 12:00 AM पर"],
      // "और" (and) comes before a weekday that is added to a date
      ["0 9 15 * 1", "महीने की 15 तारीख को और सोमवार को 09:00 AM पर"],
      ["0 9 15 * */2", "महीने की 15 तारीख को और सप्ताह के हर 2 दिन में 09:00 AM पर"],
      ["0 9 15 * 1-5/2", "महीने की 15 तारीख को और सोमवार से शुक्रवार तक हर 2 दिन में 09:00 AM पर"],
      // "of the month" is "महीने की" before a date and "महीने के" before a day
      ["0 9 1W * *", "महीने के पहले कामकाजी दिन 09:00 AM पर"],
      ["0 9 15W * *", "महीने की 15 तारीख के सबसे नज़दीकी कामकाजी दिन 09:00 AM पर"],
      ["0 9 15W-2 * *", "2 दिन पहले (महीने की 15 तारीख के सबसे नज़दीकी कामकाजी दिन से) 09:00 AM पर"],
      ["0 9 L-3 * *", "महीने के आखिरी दिन से 3 दिन पहले 09:00 AM पर"],
      // the end of the month is "the last date" in a range of dates
      ["0 0 20-L * *", "महीने की 20 से आखिरी तारीख तक 12:00 AM पर"],
      ["0 0 1-5,10 * *", "महीने की 1 से 5 और 10 तारीख को 12:00 AM पर"],
    ].forEach(([expression, expected]) => {
      it(expression, function () {
        assert.equal(cronstrue.toString(expression, { locale: "hi" }), expected);
      });
    });

    it("*/5 * * * * verbose", function () {
      assert.equal(cronstrue.toString("*/5 * * * *", { locale: "hi", verbose: true }), "हर दिन हर घंटे हर 5 मिनट में");
    });
  });

  describe("last/nearest weekday and last-day offsets", function () {
    const cases: [string, string, string][] = [
      ["it", "0 9 LW * *", "Alle 09:00, l'ultimo giorno feriale del mese"],
      ["vi", "0 9 LW * *", "Vào 09:00, vào ngày làm việc cuối cùng của tháng"],
      ["vi", "0 9 1W * *", "Vào 09:00, vào ngày làm việc đầu tiên của tháng"],
      ["vi", "0 9 15W * *", "Vào 09:00, vào ngày làm việc gần ngày 15 nhất của tháng"],
      ["my", "0 9 LW * *", "Pada 09:00 AM, pada hari bekerja terakhir bulan"],
      ["sw", "0 9 LW * *", "Kwa 09:00, siku ya kazi ya mwisho wa mwezi"],
      ["sw", "0 9 * * 5L", "Kwa 09:00, Ijumaa ya mwisho ya mwezi"],
      ["fa", "0 9 LW * *", "در 09:00, در آخرین روز کاری ماه"],
      ["fa", "0 9 1W * *", "در 09:00, در اولین روز کاری ماه"],
      ["fa", "0 9 * * 5L", "در 09:00, در آخرین جمعه ماه"],
      ["he", "0 9 * * 5L", "ב 09:00, ביום שישי האחרון של החודש"],
      ["tr", "0 9 15W * *", "Saat 09:00, ayın 15. gününe en yakın iş günü"],
      ["zh_CN", "0 9 L-3 * *", "在上午 09:00, 限每月最后一天之前的第3天"],
      ["zh_TW", "0 9 L-3 * *", "在 09:00, 每月最後一天之前的第 3 天"],
      ["es", "0 9 LW * *", "A las 09:00, en el último día hábil del mes"],
      ["es", "0 9 1W * *", "A las 09:00, en el primer día hábil del mes"],
      ["es", "0 9 15W * *", "A las 09:00, en el día hábil más próximo al 15 del mes"],
      ["ca", "0 9 LW * *", "A les 09:00, en l'últim dia laborable del mes"],
      ["ca", "0 9 1W * *", "A les 09:00, en el primer dia laborable del mes"],
      ["ca", "0 9 15W * *", "A les 09:00, en el dia laborable més proper al 15 del mes"],
      ["es", "0 9 L-1 * *", "A las 09:00, 1 día antes del último día del mes"],
      ["es", "0 9 L-3 * *", "A las 09:00, 3 días antes del último día del mes"],
      ["fr", "0 9 L-1 * *", "À 09:00, 1 jour avant le dernier jour du mois"],
      ["fr", "0 9 L-3 * *", "À 09:00, 3 jours avant le dernier jour du mois"],
      ["it", "0 9 L-1 * *", "Alle 09:00, 1 giorno prima dell'ultimo giorno del mese"],
      ["it", "0 9 L-3 * *", "Alle 09:00, 3 giorni prima dell'ultimo giorno del mese"],
      ["de", "0 9 L-1 * *", "Um 09:00, 1 Tag vor dem letzten Tag des Monats"],
      ["de", "0 9 L-3 * *", "Um 09:00, 3 Tage vor dem letzten Tag des Monats"],
      ["ca", "0 9 L-1 * *", "A les 09:00, 1 dia abans de l'últim dia del mes"],
      ["ca", "0 9 L-3 * *", "A les 09:00, 3 dies abans de l'últim dia del mes"],
      ["nl", "0 9 L-1 * *", "Om 09:00, 1 dag vóór de laatste dag van de maand"],
      ["nl", "0 9 L-3 * *", "Om 09:00, 3 dagen vóór de laatste dag van de maand"],
      ["it", "0 9 1W * *", "Alle 09:00, il primo giorno feriale del mese"],
      ["it", "0 9 15W * *", "Alle 09:00, il giorno feriale più vicino al 15 del mese"],
      ["pt_BR", "0 9 LW * *", "Às 09:00, no último dia útil do mês"],
      ["pt_BR", "0 9 1W * *", "Às 09:00, no primeiro dia útil do mês"],
      ["pt_BR", "0 9 15W * *", "Às 09:00, no dia útil mais próximo do dia 15 do mês"],
      ["pt_PT", "0 9 LW * *", "Às 09:00, no último dia útil do mês"],
      ["pt_PT", "0 9 1W * *", "Às 09:00, no primeiro dia útil do mês"],
      ["pt_PT", "0 9 15W * *", "Às 09:00, no dia útil mais próximo do dia 15 do mês"],
      ["fa", "0 9 15W * *", "در 09:00, در روز کاری نزدیک به روز 15 ماه"],
      ["ar", "0 9 LW * *", "09:00، في آخر يوم عمل من الشهر"],
      ["ar", "0 9 1W * *", "09:00، في أول يوم عمل من الشهر"],
      ["ar", "0 9 15W * *", "09:00، في يوم العمل الأقرب ليوم 15 من الشهر"],
      ["ar", "0 9 L * *", "09:00، في آخر يوم من الشهر"],
      ["fi", "0 9 LW * *", "Klo 09:00, kuukauden viimeisenä arkipäivänä"],
      ["fi", "0 9 1W * *", "Klo 09:00, kuukauden ensimmäinen arkipäivä"],
      ["fi", "0 9 15W * *", "Klo 09:00, kuukauden arkipäivä lähintä 15 päivää"],
      ["he", "0 9 1W * *", "ב 09:00, ביום החול הראשון של החודש"],
      ["he", "0 9 15W * *", "ב 09:00, ביום החול הקרוב אל 15 של החודש"],
      ["my", "0 9 1W * *", "Pada 09:00 AM, pada hari bekerja pertama bulan"],
    ];

    cases.forEach(([locale, expression, expected]) => {
      it(`${locale}: ${expression}`, function () {
        assert.equal(cronstrue.toString(expression, { locale }), expected);
      });
    });
  });

  describe("a day of month list with L", function () {
    // L is not a day number, so it is described on its own and not put in "on day %s of the month"
    const cases: [string, string, string][] = [
      ["ja", "0 0 1,L * *", "次において実施00:00、月の 1 日目と 月の最終日に"],
      ["ko", "0 0 1,L * *", "오전 12:00, 매월 1일, 해당 월의 마지막 날에"],
      ["ru", "0 0 1,L * *", "В 00:00, в 1 число месяца и в последний день месяца"],
      ["uk", "0 0 1,L * *", "О 00:00, на 1 день місяця та в останній день місяця"],
      ["pl", "0 0 1,L * *", "O 00:00, 1-ego dnia miesiąca i ostatni dzień miesiąca"],
      ["cs", "0 0 1,L * *", "V 00:00, 1. den v měsíci a poslední den v měsíci"],
      ["tr", "0 0 1,L * *", "Saat 00:00, ayın 1. günü ve ayın son günü"],
      ["fi", "0 0 1,L * *", "Klo 00:00, kuukauden 1 päivä ja kuukauden viimeisenä päivänä"],
      ["de", "0 0 1,15,L * *", "Um 00:00, an Tag 1 und 15 des Monats und am letzten Tag des Monats"],
      ["vi", "0 0 1,L * *", "Vào 00:00, vào 1 ngày trong tháng và vào ngày cuối cùng của tháng"],
    ];

    cases.forEach(([locale, expression, expected]) => {
      it(`${locale}: ${expression}`, function () {
        assert.equal(cronstrue.toString(expression, { locale }), expected);
      });
    });
  });

  describe("days of the week in Portuguese", function () {
    // sábado and domingo are masculine, the other days are feminine
    const cases: [string, string][] = [
      ["0 9 * * 0L", "Às 09:00, no último domingo do mês"],
      ["0 9 * * 7L", "Às 09:00, no último domingo do mês"],
      ["0 9 * * 6L", "Às 09:00, no último sábado do mês"],
      ["0 9 * * 5L", "Às 09:00, na última sexta-feira do mês"],
      ["0 9 * * 1,6L", "Às 09:00, somente de segunda-feira e no último sábado do mês"],
      // "dias de semana" would mean Monday to Friday
      ["0 9 * * */2", "Às 09:00, a cada 2 dias da semana"],
    ];

    ["pt_BR", "pt_PT"].forEach((locale) => {
      cases.forEach(([expression, expected]) => {
        it(`${locale}: ${expression}`, function () {
          assert.equal(cronstrue.toString(expression, { locale }), expected);
        });
      });
    });
  });

  describe("a list that starts with a range", function () {
    // The range brings its own "from" ("de lunes a miércoles"), so "only on/in" leaves out its preposition
    const cases: [string, string, string][] = [
      ["es", "0 9 * * 1-3,5", "A las 09:00, sólo de lunes a miércoles y viernes"],
      ["es", "0 9 * 1-3,6 *", "A las 09:00, sólo de enero a marzo y junio"],
      ["es", "0 0 9 1 1 ? 2020-2022,2025", "A las 09:00, el día 1 del mes, sólo en enero, sólo de 2020 a 2022 y 2025"],
      ["es", "0 9 * * 1,3-5", "A las 09:00, sólo el lunes y de miércoles a viernes"],
      ["fr", "0 9 * * 1-3,5", "À 09:00, uniquement de lundi à mercredi et vendredi"],
      ["fr", "0 9 * 1-3,6 *", "À 09:00, uniquement de janvier à mars et juin"],
      ["ca", "0 9 * * 1-3,5", "A les 09:00, només de dilluns a dimecres i divendres"],
      ["ca", "0 9 * 1-3,6 *", "A les 09:00, només de gener a març i juny"],
      ["pt_BR", "0 9 * 1-3,6 *", "Às 09:00, somente de janeiro a março e junho"],
      ["pt_BR", "0 9 * 10-12,1 *", "Às 09:00, somente de outubro a dezembro e janeiro"],
      ["pt_PT", "0 9 * * 1-3,5", "Às 09:00, somente de segunda-feira a quarta-feira e sexta-feira"],
      ["pt_PT", "0 9 * 1-3,6 *", "Às 09:00, somente de janeiro a março e junho"],
      ["ro", "0 9 * 1-3,6 *", "La 09:00, doar de ianuarie până martie și iunie"],
      ["ru", "0 9 * * 1-3,5", "В 09:00, только с понедельника по среду и пятницу"],
      ["ru", "0 9 * * 2-4,6", "В 09:00, только со вторника по четверг и субботу"],
      ["tg", "0 9 * * 1-3,5", "Дар 09:00, танҳо аз душанбе то чоршанбе ва ҷумъа"],
      ["cs", "0 9 * * 1-3,5", "V 09:00, pouze od Pondělí do Středa a Pátek"],
      ["cs", "0 9 * 1-3,6 *", "V 09:00, pouze od Leden do Březen a Červen"],
      ["sk", "0 9 * * 1-3,5", "V 09:00, iba od Pondelok do Streda a Piatok"],
      ["sk", "0 9 * 1-3,6 *", "V 09:00, iba od Január do Marec a Jún"],
      ["sl", "0 9 * * 1-3,5", "Ob 09:00, samo od Ponedeljek do Sreda in Petek"],
      ["sl", "0 9 * 1-3,6 *", "Ob 09:00, samo od januar do marec in junij"],
      ["hr", "0 9 * 1-3,6 *", "U 09:00, samo od siječanj do ožujak i lipanj"],
      ["sr", "0 9 * 1-3,6 *", "U 09:00, samo od januar do mart i jun"],
    ];

    cases.forEach(([locale, expression, expected]) => {
      it(`${locale}: ${expression}`, function () {
        assert.equal(cronstrue.toString(expression, { locale }), expected);
      });
    });
  });

  describe("a second, minute, hour or day of month list that starts with a range", function () {
    // The range brings its own "from" ("de 5 a 10"), so the "at" or "on" before the list is left out
    const cases: [string, string, string][] = [
      ["es", "5-10,20 * * * *", "De 5 a 10 y 20 minutos de la hora"],
      ["es", "0 9-11,15 * * *", "Cada hora, de 09:00 a 11:00 y 15:00"],
      ["es", "0 0 1-5,10 * *", "A las 00:00, los días de 1 a 5 y 10 del mes"],
      ["es", "10-20,30 * * * * *", "De 10 a 20 y 30 segundos del minuto"],
      ["es", "5,10-15 * * * *", "A los 5 y de 10 a 15 minutos de la hora"],
      ["ca", "5-10,20 * * * *", "De 5 a 10 i 20 minuts de l'hora"],
      ["ca", "0 0 1-5,10 * *", "A les 00:00, els dies de 1 a 5 i 10 del mes"],
      ["pt_BR", "5-10,20 * * * *", "De 5 a 10 e 20 minutos da hora"],
      ["pt_BR", "0 9-11,15 * * *", "A cada hora, de 09:00 a 11:00 e 15:00"],
      ["pt_BR", "0 0 1-5,10 * *", "Às 00:00, nos dias de 1 a 5 e 10 do mês"],
      ["pt_PT", "0 0 1-5,10 * *", "Às 00:00, nos dias de 1 a 5 e 10 do mês"],
      ["fr", "0 0 1-5,10 * *", "À 00:00, les jours de 1 à 5 et 10 du mois"],
      ["cs", "5-10,20 * * * *", "Od 5 do 10 a 20 minut"],
      ["sk", "0 9-11,15 * * *", "Každú hodinu, od 09:00 do 11:00 a 15:00"],
      ["hr", "5-10,20 * * * *", "Od 5 do 10 i 20 minuta nakon punog sata"],
      ["sr", "0 9-11,15 * * *", "Svaki sat, od 09:00 do 11:00 i 15:00"],
      ["pl", "5-10,20 * * * *", "W minutach od 5 do 10 i 20"],
      ["sl", "0 9-11,15 * * *", "Vsako uro, od 09:00 do 11:00 in 15:00"],
      ["ro", "25-30,40 * * * *", "De 25 până 30 și 40 de minute"],
      ["ro", "25-30,40 * * * * *", "De 25 până 30 și 40 de secunde"],
      ["ru", "5-10,20 * * * *", "С 5 по 10 и 20 минут"],
      ["ru", "0 0 1-5,10 * *", "В 00:00, с 1 по 5 и 10 число месяца"],
      ["tg", "0 9-11,15 * * *", "Ҳар соат, аз 09:00 то 11:00 ва 15:00"],
      ["bg", "0 9-11,15 * * *", "Всеки час, от 09:00 до 11:00 и 15:00"],
      ["bg", "0 0 1-5,10 * *", "В 00:00, от 1 до 5 и 10-то число от месеца"],
    ];

    cases.forEach(([locale, expression, expected]) => {
      it(`${locale}: ${expression}`, function () {
        assert.equal(cronstrue.toString(expression, { locale }), expected);
      });
    });
  });

  describe("@reboot", function () {
    const expectedByLocale: { [locale: string]: string } = {
      af: "Loop een keer, met opstart",
      ar: "تشغيل مرة واحدة، عند بدء التشغيل",
      az: "Başlanğıcda bir dəfə icra olunur",
      be: "Выканаць адзін раз, пры запуску",
      bg: "Изпълнение веднъж, при стартиране",
      ca: "Executa una vegada, en iniciar",
      cs: "Spustit jednou, při startu",
      da: "Kør én gang, ved opstart",
      de: "Einmal ausführen, beim Start",
      en: "Run once, at startup",
      es: "Ejecutar una vez, al iniciar",
      fa: "یک بار اجرا شود، هنگام راه‌اندازی",
      fi: "Suorita kerran, käynnistyksen yhteydessä",
      fr: "Exécuter une fois, au démarrage",
      he: "הרצה אחת, בעת ההפעלה",
      hi: "सिस्टम शुरू होने पर एक बार चलाएँ",
      hr: "Pokreni jednom, pri pokretanju",
      hu: "Egyszer fut le, rendszerindításkor",
      id: "Jalankan sekali, saat mulai",
      it: "Esegui una volta, all'avvio",
      ja: "起動時に1回実行",
      ko: "시작 시 한 번 실행",
      my: "Jalankan sekali, semasa permulaan",
      nb: "Kjør én gang, ved oppstart",
      nl: "Eén keer uitvoeren, bij het opstarten",
      nn: "Køyr éin gong, ved oppstart",
      pl: "Uruchom raz, przy starcie",
      pt_BR: "Executar uma vez, na inicialização",
      pt_PT: "Executar uma vez, no arranque",
      ro: "Rulează o dată, la pornire",
      ru: "Выполнить один раз, при запуске",
      sk: "Spustiť raz, pri štarte",
      sl: "Zaženi enkrat, ob zagonu",
      sr: "Pokreni jednom, pri pokretanju",
      sv: "Kör en gång, vid uppstart",
      sw: "Endesha mara moja, wakati wa kuanza",
      tg: "Як бор иҷро шавад, ҳангоми оғоз",
      th: "ทำงานครั้งเดียว เมื่อเริ่มระบบ",
      tr: "Başlangıçta bir kez çalıştır",
      uk: "Виконати один раз, при запуску",
      vi: "Chạy một lần, khi khởi động",
      zh_CN: "开机时运行一次",
      zh_TW: "開機時執行一次",
    };

    for (const locale of Object.keys(allLocales)) {
      it(locale, function () {
        assert.equal(cronstrue.toString("@reboot", { locale }), expectedByLocale[locale]);
      });
    }

    it("is covered by every locale", function () {
      assert.deepEqual(Object.keys(allLocales).sort(), Object.keys(expectedByLocale).sort());
    });
  });
});
