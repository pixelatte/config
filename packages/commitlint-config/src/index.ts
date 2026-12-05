/**
 * Commitlint config: Conventional Commits, from `@commitlint/config-conventional`.
 *
 * Every rule changed from the preset carries a comment saying why.
 */

// External dependencies
import type { UserConfig } from '@commitlint/types';

const config: UserConfig = {
	extends: ['@commitlint/config-conventional'],
	rules: {
		// URLs, stack traces, and pasted output cannot be wrapped at 100 characters.
		'body-max-line-length': [0],
		'footer-max-line-length': [0],
	},
};

export default config;
