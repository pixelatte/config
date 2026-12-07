/**
 * Base ESLint layer: JavaScript and JSDoc rules shared by every project.
 *
 * Most rules come from presets. Every rule outside them carries a comment
 * saying why it exists.
 */

// External dependencies
import js from '@eslint/js';
import type { Linter } from 'eslint';
import prettierConfig from 'eslint-config-prettier';
import jsdoc from 'eslint-plugin-jsdoc';

// Internal dependencies
import imports from './imports.ts';
import starter from './starter.ts';

const config: Linter.Config[] = [
	js.configs.recommended,
	jsdoc.configs['flat/recommended'],
	// Turns off every rule that would fight Prettier over formatting.
	prettierConfig,
	starter,
	imports,
];

export default config;
