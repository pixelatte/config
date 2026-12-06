// External dependencies
import type { ReactNode } from 'react';

// Internal dependencies
import { Label } from './label';

/**
 * Reads a counter.
 *
 * @returns The count.
 */
function useCount(): number {
	return 0;
}

/**
 * Breaks the Expo preset's rules and the React starter rules.
 *
 * @param props      Component props.
 * @param props.show Whether to count.
 * @param props.key  Environment variable to show.
 * @returns The element.
 */
export function Broken( { show, key }: { show: boolean; key: string } ): ReactNode {
	if ( show ) {
		useCount();
	}

	const value = process.env[ key ];

	return (
		<>
			<Label bold={ true } title={ 'Save' }>{ value }</Label>
		</>
	);
}
