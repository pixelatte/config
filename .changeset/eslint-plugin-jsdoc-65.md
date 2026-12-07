---
'@pxlatte/eslint-config': minor
---

Updates `eslint-plugin-jsdoc` to version 65. `jsdoc/require-returns` now accepts `@return` and other aliases of `@returns`, and no longer asks for a return tag on signatures that return `Promise<void>` or an assertion. Some rules set to `warn` report more, such as `jsdoc/require-returns-check` on a `switch` that can end without returning.
