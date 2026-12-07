# @pxlatte/eslint-config

Shared ESLint flat configs: a base layer plus `typescript` and `expo` layers.

## Requirements

- Node `^22.22.2 || >=24.15.0`, required by `eslint-plugin-jsdoc`.
- ESLint `^9.22.0`. ESLint 10 is not supported yet because `eslint-plugin-react`, which the `expo` layer uses, does not support it.
- TypeScript `>=5.0.0 <6.1.0`, if the project uses TypeScript. `typescript-eslint` does not support TypeScript 7 yet.

## Installing

```bash
npm install --save-dev @pxlatte/eslint-config

# TypeScript projects also need TypeScript
npm install --save-dev typescript@~6.0
```

npm installs ESLint along with it, as a peer dependency. Add `eslint@^9.22` to the command as well to pin its version in the project's `package.json`.

## Usage

Compose the layers the project needs, base first, and add overrides after them.

| Layer        | Contents                                                                              |
| ------------ | ------------------------------------------------------------------------------------- |
| base         | `@eslint/js` and `eslint-plugin-jsdoc` recommended, and `eslint-config-prettier`      |
| `typescript` | `typescript-eslint` recommended, for TypeScript files only                            |
| `expo`       | `eslint-config-expo`: React, hooks, import, and Expo rules, plus React Native globals |

Suggested scripts:

```json
{
	"scripts": {
		"lint:js": "eslint .",
		"lint:js:fix": "eslint . --fix"
	}
}
```

### Expo projects

This config replaces the `eslint.config.js` that Expo generates:

```js
// eslint.config.mjs
// @ts-check

// External dependencies
import base from '@pxlatte/eslint-config';
import expo from '@pxlatte/eslint-config/expo';
import typescript from '@pxlatte/eslint-config/typescript';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
	...base,
	...typescript,
	...expo,
	globalIgnores(['dist/*']),
]);
```

`eslint-config-expo` comes with this package, so it can be removed from the project's `devDependencies`.

### Node projects

Node projects use the base and `typescript` layers. The base layer sets no environment globals, so the project declares Node's:

```js
// eslint.config.mjs
// @ts-check

// External dependencies
import base from '@pxlatte/eslint-config';
import typescript from '@pxlatte/eslint-config/typescript';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
	...base,
	...typescript,
	{
		languageOptions: { globals: globals.node },
	},
]);
```

### TypeScript config files

The config can also be written as `eslint.config.ts`, without the `// @ts-check` line. ESLint loads it through `jiti`, which the project installs itself:

```bash
npm install --save-dev jiti
```

## Style

Every layer follows the same style:

- **Imports.** External imports come first, then internal ones, each group sorted alphabetically under a label. Imports starting with `.`, `#`, `@/`, or `~/` count as internal, and Node built-ins count as external. Side-effect imports (`import 'react-native-gesture-handler'`) come before both groups, in their original order, since moving one can change behavior.

  ```ts
  import 'react-native-gesture-handler';

  // External dependencies
  import { useState } from 'react';
  import { Text } from 'react-native';

  // Internal dependencies
  import { Label } from '@/components/label';
  ```

- **JSDoc.** One blank line between the description and the tags.

## Versioning

| Bump  | Trigger                                                                                     |
| ----- | ------------------------------------------------------------------------------------------- |
| Major | New rule at `error`, a rule promoted from `warn` to `error`, new major of a peer dependency |
| Minor | New rule at `warn`, new optional layer or export                                            |
| Patch | Loosened, fixed, or removed rule; internal dependency bumps                                 |

A new rule enters at `warn` in a minor release and moves to `error` in the next major, so adding a rule never breaks a project unannounced. Removing or loosening a rule is always a patch.
