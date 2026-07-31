const assert = require("assert");
const { capitalize, truncate, slugify } = require("../src/stringUtils");

assert.strictEqual(capitalize("hello"), "Hello");
assert.strictEqual(capitalize(""), "");

assert.strictEqual(truncate("Hello World", 5), "Hello...");
assert.strictEqual(truncate("Hi", 5), "Hi");

assert.strictEqual(slugify("Hello World!"), "hello-world");
assert.strictEqual(slugify("  Trim Me  "), "trim-me");

console.log("All tests passed.");
