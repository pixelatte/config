/**
 * Smoke tests. Each fixture is a project that composes a set of layers, as a
 * real project would. Its valid file must pass ESLint and Prettier, and its
 * invalid file must report the rules it was written to break.
 */

// External dependencies
import { ESLint, type Linter } from 'eslint';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { promisify } from 'node:util';
import * as prettier from 'prettier';

const run = promisify(execFile);

/**
 * Each fixture adds one layer to the previous fixture's, and its invalid file
 * breaks only the rules that layer adds.
 */
const fixtures = [
	{
		name: 'base',
		layers: 'base layer',
		valid: 'valid.js',
		invalid: 'invalid.js',
		expected: [
			// Starter rules.
			'curly',
			'consistent-return',
			'require-await',
			'no-use-before-define',
			// Import order.
			'perfectionist/sort-imports',
			// JSDoc, including types, which JavaScript files must document.
			'jsdoc/require-param',
			'jsdoc/require-param-type',
			'jsdoc/require-returns',
			'jsdoc/tag-lines',
			'jsdoc/check-tag-names',
		],
	},
	{
		name: 'typescript',
		layers: 'base and TypeScript layers',
		valid: 'valid.ts',
		invalid: 'invalid.ts',
		expected: [
			'@typescript-eslint/no-explicit-any',
			// Replaces the core rule, which misreports type references.
			'@typescript-eslint/no-use-before-define',
		],
	},
	{
		name: 'expo',
		layers: 'base, TypeScript, and Expo layers',
		valid: 'valid.tsx',
		invalid: 'invalid.tsx',
		expected: [
			// The Expo preset, and the React starter rules.
			'react-hooks/rules-of-hooks',
			'expo/no-dynamic-env-var',
			'react/jsx-boolean-value',
			'react/jsx-curly-brace-presence',
			'react/jsx-no-useless-fragment',
		],
	},
];

for (const { name, layers, valid, invalid, expected } of fixtures) {
	const fixture = join(import.meta.dirname, 'fixtures', name);

	/**
	 * Lints one fixture file with the fixture's own `eslint.config.mjs`.
	 *
	 * @param file File name inside the fixture.
	 * @returns Lint messages.
	 */
	async function lint(file: string): Promise<Linter.LintMessage[]> {
		const eslint = new ESLint({ cwd: fixture });
		const [result] = await eslint.lintFiles([file]);
		return result.messages;
	}

	/**
	 * Checks whether a fixture file is formatted according to the Prettier config that applies to it.
	 *
	 * @param file File name inside the fixture.
	 * @returns True if the file is already formatted.
	 */
	async function isFormatted(file: string): Promise<boolean> {
		const filepath = join(fixture, file);
		const options = await prettier.resolveConfig(filepath);
		const source = await readFile(filepath, 'utf8');
		return prettier.check(source, { ...options, filepath });
	}

	describe(`${name} fixture: ${layers}`, () => {
		it('reports nothing for the valid file', async () => {
			assert.deepEqual(await lint(valid), []);
		});

		it('reports the expected rules for the invalid file', async () => {
			const found = new Set((await lint(invalid)).map((m) => m.ruleId));
			for (const rule of expected) {
				assert.ok(found.has(rule), `${rule} not reported`);
			}
		});

		it('has no rules that conflict with Prettier', async () => {
			// eslint-config-prettier's CLI exits non-zero when it finds a conflict.
			await run('npx', ['eslint-config-prettier', valid], { cwd: fixture });
		});

		it('formats the valid file with Prettier', async () => {
			assert.equal(await isFormatted(valid), true);
		});

		it('flags the invalid file as unformatted', async () => {
			assert.equal(await isFormatted(invalid), false);
		});
	});
}
