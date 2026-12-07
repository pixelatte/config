// External dependencies
import { join } from 'node:path';

// Internal dependencies
import { cacheDir } from './paths';

/**
 * Reads a value.
 *
 * @param key Cache key.
 * @returns The value.
 */
export function read( key: any ): string {
	return join( cacheDir, key, limit );
}

const limit = '10';
