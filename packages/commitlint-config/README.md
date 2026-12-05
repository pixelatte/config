# @pxlatte/commitlint-config

Shared commitlint config: [Conventional Commits](https://www.conventionalcommits.org/).

The config extends `@commitlint/config-conventional`. Messages look like `feat(parser): add array support`: a type, an optional scope, and a lowercase subject without a full stop.

## Requirements

- Node `>=22.12.0`, required by commitlint 21.
- commitlint 21.

## Installing

```bash
npm install --save-dev @pxlatte/commitlint-config
```

npm installs `@commitlint/cli` along with it, as a peer dependency. Add `@commitlint/cli` to the command as well to pin its version in the project's `package.json`.

## Usage

Name the config in `commitlint.config.mjs`:

```js
// commitlint.config.mjs
export default {
	extends: ['@pxlatte/commitlint-config'],
};
```

Or, without a config file, in `package.json`:

```json
{
	"commitlint": {
		"extends": ["@pxlatte/commitlint-config"]
	}
}
```

Add rules after `extends` to override the shared ones, for example to limit the scopes:

```js
export default {
	extends: ['@pxlatte/commitlint-config'],
	rules: {
		'scope-enum': [2, 'always', ['api', 'web']],
	},
};
```

### Checking each commit

A `commit-msg` hook checks the message before the commit is created. With [husky](https://typicode.github.io/husky/):

```bash
npm install --save-dev husky
npx husky init
echo 'npx --no -- commitlint --edit "$1"' > .husky/commit-msg
```

`husky init` also creates `.husky/pre-commit`, which runs `npm test`; edit or delete it.

### Checking pull requests

A hook can be skipped with `git commit --no-verify`, so commits can be checked in CI as well:

```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0
- run: npm ci
- run: npx commitlint --from ${{ github.event.pull_request.base.sha }} --to ${{ github.event.pull_request.head.sha }} --verbose
```

## Versioning

| Bump  | Trigger                                                                                    |
| ----- | ------------------------------------------------------------------------------------------ |
| Major | A rule that rejects messages the previous version accepted, new major of a peer dependency |
| Minor | New export                                                                                 |
| Patch | Loosened, fixed, or removed rule; internal dependency bumps                                |
