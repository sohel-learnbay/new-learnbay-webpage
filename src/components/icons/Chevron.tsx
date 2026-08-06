type IconProps = { className?: string };

/**
 * Material Symbols glyphs (Apache-2.0), inlined rather than pulling in
 * `@mui/icons-material` — that package requires `@mui/material` + Emotion as
 * peers, which is a lot of runtime and a second styling system to carry for
 * two arrows. These are the same paths MUI ships.
 *
 * They fill with `currentColor`, so colour is set with a normal text-* class
 * instead of swapping between two pre-coloured image files.
 */
export function KeyboardArrowDown({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
    </svg>
  );
}

export function KeyboardArrowUp({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z" />
    </svg>
  );
}

export function KeyboardArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
    </svg>
  );
}
