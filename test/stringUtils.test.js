const assert = require("assert");
const { capitalize, slugify } = require("../src/stringUtils");

assert.strictEqual(capitalize("hello"), "Hello");
assert.strictEqual(capitalize(""), "");

assert.strictEqual(slugify("Hello World!"), "hello-world");
assert.strictEqual(slugify("  Trim Me  "), "trim-me");

console.log("All tests passed.");
