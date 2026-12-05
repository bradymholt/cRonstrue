// This file allows dist/cronstrue-i18n.js to be required from Node as:
// var cronstrue = require('cronstrue/i18n');

// Assign the require() call directly so Node can detect the named exports
// (such as `toString`) when this file is imported from an ES module.
module.exports = require("./dist/cronstrue-i18n.js");
