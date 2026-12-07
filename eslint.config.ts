// External dependencies
import base from '@pxlatte/eslint-config';
import typescript from '@pxlatte/eslint-config/typescript';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
	{
		// Build output, and fixtures that break rules on purpose (the smoke tests lint them).
		ignores: ['packages/*/dist/', 'tests/fixtures/'],
	},
	...base,
	...typescript,
	{
		languageOptions: { globals: globals.node },
	},
]);
