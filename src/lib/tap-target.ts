/**
 * A one-letter link ("x") is widened to the minimum tap target, 24px, or 44px
 * on touch. The negative margin takes the added width back out of the layout.
 */
export function narrowLabelClass(label: string): string {
  return label.length === 1 ? '-mx-2 pointer-coarse:-mx-4.5' : ''
}
