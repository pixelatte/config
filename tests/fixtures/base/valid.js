// External dependencies
import { join } from 'node:path';

// Internal dependencies
import { cacheDir } from './paths.js';

/**
 * Builds the cache path for a key.
 *
 * @param {string} key Cache key.
 * @returns {string} The path.
 */
export function cachePath(key) {
	if (!key) {
		throw new Error('A key is required.');
	}

	return join(cacheDir, key);
}
