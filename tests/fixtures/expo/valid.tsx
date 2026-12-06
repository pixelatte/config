// External dependencies
import type { ReactNode } from 'react';

// Internal dependencies
import { Label } from './label';

/**
 * Greets someone by name.
 *
 * @param props      Component props.
 * @param props.name Who to greet.
 * @returns The greeting.
 */
export function Greeting({ name }: { name: string }): ReactNode {
	if (!name) {
		return null;
	}

	return <Label bold>{`Hello, ${name}`}</Label>;
}
