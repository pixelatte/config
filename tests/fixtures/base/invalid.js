import { cacheDir } from './paths.js';
import { join } from 'node:path';

/**
 * Reads a value.
 * @param key Cache key.
 * @return {string} The value.
 */
export function read( key ) {
	if ( key ) return join( cacheDir, limit );
}

const limit = '10';

/**
 * Has nothing to await.
 *
 * @returns {number} The timeout.
 */
export async function load( timeout ) {
	return timeout;
}

/**
 * Documents no return value.
 *
 * @param {string} name The name.
 */
export function greet( name ) {
	return name;
}
