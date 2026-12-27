# Changelog

## 1.1.1

### Patch Changes

- ee231f0: Raises the minimum versions of `eslint-config-prettier` to 10.2.0, `eslint-plugin-jsdoc` to 65.8.2, and `typescript-eslint` to 8.75.0.

## 1.1.0

### Minor Changes

- 93b756a: Updates `eslint-plugin-jsdoc` to version 65. `jsdoc/require-returns` now accepts `@return` and other aliases of `@returns`, and no longer asks for a return tag on signatures that return `Promise<void>` or an assertion. Some rules set to `warn` report more, such as `jsdoc/require-returns-check` on a `switch` that can end without returning.

### Patch Changes

- 2dc20e3: Raises the minimum `eslint-config-prettier` version to 10.1.9.

## 1.0.1

### Patch Changes

- a5fbcb6: Published from GitHub Actions, with npm provenance. The configs are unchanged.

## 1.0.0

Initial release.
