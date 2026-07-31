# string-utils

A tiny collection of string helper functions for Node.js.

## Functions

- `capitalize(str)` — uppercases the first letter of a string.
- `truncate(str, maxLength)` — shortens a string to `maxLength` characters, appending `...` if truncated.
- `slugify(str)` — converts a string into a URL-friendly slug.

## Usage

```js
const { capitalize, truncate, slugify } = require("./src/stringUtils");

capitalize("hello");        // "Hello"
truncate("Hello World", 5); // "Hello..."
slugify("Hello World!");    // "hello-world"
```

## Tests

Run the test suite with:

```bash
npm test
```
