/**
 * TypeScript ESLint layer. Compose it after the base layer.
 */

// External dependencies
import type { Linter } from 'eslint';
import tseslint from 'typescript-eslint';

// Internal dependencies
import { typescriptFiles as files } from './files.ts';

const config: Linter.Config[] = [
	// Limited to TypeScript files. The preset applies its rules to JavaScript
	// files too, where they duplicate core rules (`no-unused-vars`) and flag
	// `require()` in CommonJS config files.
	...tseslint.configs.recommended.map((preset) => ({ ...preset, files })),
	{
		name: '@pxlatte/eslint-config/typescript',
		files,
		rules: {
			// TypeScript already carries the types, so JSDoc should not repeat them.
			'jsdoc/require-param-type': 'off',
			'jsdoc/require-returns-type': 'off',
			'jsdoc/require-property-type': 'off',
			// Same rule as the base layer, but the core version misreports type references.
			'no-use-before-define': 'off',
			'@typescript-eslint/no-use-before-define': [
				'error',
				{ functions: false, classes: false },
			],
		},
	},
];

export default config;
