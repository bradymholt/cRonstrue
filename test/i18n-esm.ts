import "mocha";
import { assert } from "chai";
import { execFileSync } from "child_process";
import { existsSync } from "fs";
import * as path from "path";
import { pathToFileURL } from "url";

// i18n.d.ts declares a named `toString` export, so `cronstrue/i18n` must provide it when it is
// imported from an ES module. This loads the bundled entry, so run `npm run bundle` first.
describe("cronstrue/i18n from an ES module", function () {
  const entry = path.join(__dirname, "..", "i18n.js");

  before(function () {
    if (!existsSync(path.join(__dirname, "..", "dist", "cronstrue-i18n.js"))) {
      this.skip();
    }
  });

  it("supports the named toString import", function () {
    const output = execFileSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `import cronstrue, { toString } from ${JSON.stringify(pathToFileURL(entry).href)};
         console.log(toString("*/5 * * * *", { locale: "fr" }));
         console.log(cronstrue.toString("*/5 * * * *", { locale: "fr" }));`,
      ],
      { encoding: "utf8" },
    );

    assert.equal(output, "Toutes les 5 minutes\nToutes les 5 minutes\n");
  });
});
