/**
 * The starter rules added on top of the base presets; not a public export.
 */

// External dependencies
import type { Linter } from 'eslint';

const starter: Linter.Config = {
	name: '@pxlatte/eslint-config/base',
	rules: {
		// Braceless blocks hide bugs when a second line is added later.
		// Placed after eslint-config-prettier, which disables it by default.
		curly: ['error', 'all'],
		// An async function with no `await` is usually a mistake or a stale refactor.
		'require-await': 'error',
		// A function should either always return a value or never do so.
		'consistent-return': 'error',
		// Variables must be declared before use; hoisted functions and classes are fine.
		'no-use-before-define': ['error', { functions: false, classes: false }],
		// Past 15 branches a function is hard to follow and should be split.
		complexity: ['error', 15],
		// Documented parameters and return values are the point of JSDoc;
		// the preset only warns.
		'jsdoc/require-param': 'error',
		'jsdoc/require-returns': 'error',
		// A one-line summary helps readers, but should not block a commit.
		'jsdoc/require-description': 'warn',
		// One blank line between the description and the tags.
		'jsdoc/tag-lines': ['error', 'any', { startLines: 1 }],
	},
};

export default starter;
