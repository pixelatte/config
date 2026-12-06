type LabelProps = { children: string; bold?: boolean };

/**
 * Renders a label.
 *
 * @param props          Component props.
 * @param props.children Label text.
 * @returns The label text.
 */
export function Label({ children }: LabelProps) {
	return children;
}
