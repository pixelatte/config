// External dependencies
import { join } from 'node:path';

// Internal dependencies
import { cacheDir } from './paths';

// A type referenced before its declaration is fine in TypeScript.
type Entry = { key: Key; path: string };
type Key = string;

/**
 * Builds the cache entry for a key.
 *
 * @param key Cache key.
 * @returns The entry.
 */
export function entry(key: Key): Entry {
	if (!key) {
		throw new Error('A key is required.');
	}

	return { key, path: join(cacheDir, key) };
}
