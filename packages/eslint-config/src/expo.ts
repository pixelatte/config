/**
 * Expo ESLint layer, for React Native apps built with Expo: `eslint-config-expo`
 * plus the React starter rules. Compose it after the base layer, and after the
 * TypeScript layer if the project uses TypeScript.
 */

// External dependencies
import type { Linter } from 'eslint';
import expo from 'eslint-config-expo/flat.js';

// Internal dependencies
import { typescriptFiles } from './files.ts';

const config: Linter.Config[] = [
	...expo,
	{
		name: '@pxlatte/eslint-config/expo',
		rules: {
			// `disabled` reads better than `disabled={true}`.
			'react/jsx-boolean-value': ['error', 'never'],
			// No `{'text'}` or `prop={'value'}` where a plain string does the job.
			'react/jsx-curly-brace-presence': 'error',
			// A fragment around a single child adds nothing.
			'react/jsx-no-useless-fragment': 'error',
			// Unused variables are usually leftovers from a refactor; the Expo preset
			// only warns, and ignores unused parameters.
			'no-unused-vars': 'error',
		},
	},
	{
		name: '@pxlatte/eslint-config/expo/typescript',
		files: typescriptFiles,
		rules: {
			// TypeScript files use the typescript-eslint version, as the Expo preset does.
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': 'error',
		},
	},
];

export default config;
