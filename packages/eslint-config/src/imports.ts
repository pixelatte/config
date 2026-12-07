/**
 * Import order, shared by every project; not a public export.
 */

// External dependencies
import type { Linter } from 'eslint';
import perfectionist from 'eslint-plugin-perfectionist';

const imports: Linter.Config = {
	name: '@pxlatte/eslint-config/imports',
	plugins: { perfectionist },
	rules: {
		// External, then Internal imports, each group sorted
		// alphabetically under a `// … dependencies` label. Side-effect imports
		// come first, in their original order, since moving one can change
		// behavior. `@/` and `~/` aliases count as internal.
		'perfectionist/sort-imports': [
			'error',
			{
				type: 'alphabetical',
				groups: [
					['side-effect', 'side-effect-style'],
					{
						group: ['builtin', 'external', 'unknown'],
						commentAbove: 'External dependencies',
					},
					{
						group: [
							'internal',
							'subpath',
							'tsconfig-path',
							'parent',
							'sibling',
							'index',
						],
						commentAbove: 'Internal dependencies',
					},
				],
				newlinesBetween: 1,
			},
		],
	},
};

export default imports;
