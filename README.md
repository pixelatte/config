# pixelatte/config

Shared configs for Pixelatte projects. Each config is a separate package, so a project installs only what it uses. Packages are published under the `@pxlatte` npm scope.

| Package                                                    | Contents                                    |
| ---------------------------------------------------------- | ------------------------------------------- |
| [`@pxlatte/commitlint-config`](packages/commitlint-config) | commitlint config for Conventional Commits  |
| [`@pxlatte/eslint-config`](packages/eslint-config)         | ESLint flat configs: base, TypeScript, Expo |
| [`@pxlatte/prettier-config`](packages/prettier-config)     | Prettier config                             |

Each package's README covers its requirements, installation, and usage.

The packages are written in TypeScript and ship type declarations, so a config file with `// @ts-check` is type-checked in the editor.

## Versioning

Each package follows semver on its own. What counts as a breaking change depends on the tool, so each package README has its own versioning table.

## Proposing a change

Open an issue with:

- the change,
- the motivating example from a real project,
- the package it belongs to.

Releasing is covered in [RELEASING.md](RELEASING.md).
