# @pxlatte/prettier-config

Shared Prettier config.

## Installing

```bash
npm install --save-dev @pxlatte/prettier-config
```

Prettier 3 is required. npm installs it along with the config, as a peer dependency. Add `prettier` to the command as well to pin its version in the project's `package.json`.

## Usage

Without overrides, name the config in `.prettierrc.json` (or in a `"prettier"` key in `package.json`):

```json
"@pxlatte/prettier-config"
```

Prettier has no `extends`, so overriding options takes a JavaScript config that spreads the shared one:

```js
// prettier.config.mjs
import base from '@pxlatte/prettier-config';

export default {
	...base,
	printWidth: 100,
};
```

Suggested scripts:

```json
{
	"scripts": {
		"format": "prettier . --check",
		"format:fix": "prettier . --write"
	}
}
```

## Versioning

| Bump  | Trigger                                                        |
| ----- | -------------------------------------------------------------- |
| Major | Any formatting change, new major of a peer dependency          |
| Minor | New export                                                     |
| Patch | Fixes that do not change formatting; internal dependency bumps |
