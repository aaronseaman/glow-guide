import type { JSX } from 'preact';

/**
 * The complete UI glyph set, drawn as inline SVG. There is no emoji anywhere in
 * Glow Guide — see ART_BIBLE.md. Character art and illustration come from the
 * ChatGPT pipeline; these are only the small functional marks.
 *
 * Every glyph is drawn in a 24×24 box, stroked, round caps, so they sit together.
 */

export type GlyphName =
  | 'spark'
  | 'leaf'
  | 'cloud'
  | 'cloud-sun'
  | 'storm'
  | 'snow'
  | 'sun'
  | 'moon'
  | 'heart'
  | 'people'
  | 'bottle'
  | 'coin'
  | 'gem'
  | 'chest'
  | 'star'
  | 'scroll'
  | 'home'
  | 'journey'
  | 'breathe'
  | 'book'
  | 'more'
  | 'back'
  | 'close'
  | 'settings'
  | 'check'
  | 'plus'
  | 'shield'
  | 'phone'
  | 'refresh'
  | 'clock';

interface Props extends JSX.SVGAttributes<SVGSVGElement> {
  name: GlyphName;
  size?: number;
  /** Decorative by default; pass a label when the glyph carries meaning on its own. */
  label?: string;
}

const PATHS: Record<GlyphName, JSX.Element> = {
  spark: <path d="M12 3.5c.7 4.3 1.5 5.1 5.8 5.8-4.3.7-5.1 1.5-5.8 5.8-.7-4.3-1.5-5.1-5.8-5.8 4.3-.7 5.1-1.5 5.8-5.8ZM17.8 15.6c.35 2 .7 2.35 2.7 2.7-2 .35-2.35.7-2.7 2.7-.35-2-.7-2.35-2.7-2.7 2-.35 2.35-.7 2.7-2.7Z" />,
  leaf: (
    <>
      <path d="M20 4c0 8.5-4.6 13-11 13H5c0-8 5-13 11-13h4Z" />
      <path d="M5 20c1.5-4.5 4.5-8 9-10" />
    </>
  ),
  cloud: <path d="M7.5 18h9.2a3.8 3.8 0 0 0 .3-7.6A5.5 5.5 0 0 0 6.6 11 3.5 3.5 0 0 0 7.5 18Z" />,
  'cloud-sun': (
    <>
      <path d="M8 10.5a4 4 0 0 1 6-3.4" />
      <path d="M13.5 4.5v1.6M18.8 6.7l-1.1 1.1M21 12h-1.6" />
      <path d="M6.8 19h8.4a3.2 3.2 0 0 0 .2-6.4 4.6 4.6 0 0 0-8.7-.4A3 3 0 0 0 6.8 19Z" />
    </>
  ),
  storm: (
    <>
      <path d="M7.2 15h8.6a3.4 3.4 0 0 0 .3-6.8 5 5 0 0 0-9.4-.4A3.2 3.2 0 0 0 7.2 15Z" />
      <path d="M12.5 16.5 10 20h3l-1.5 3" />
    </>
  ),
  snow: (
    <>
      <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.6v2M12 19.4v2M4.4 12h-2M21.6 12h-2M6.3 6.3 4.9 4.9M19.1 19.1l-1.4-1.4M17.7 6.3l1.4-1.4M4.9 19.1l1.4-1.4" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
  heart: <path d="M12 20s-7.3-4.4-7.3-9.4A4.1 4.1 0 0 1 12 8.2a4.1 4.1 0 0 1 7.3 2.4C19.3 15.6 12 20 12 20Z" />,
  people: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 19.5c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" />
      <path d="M16 6.2a3 3 0 0 1 0 5.6M17.5 15.2c2 .6 3.4 2.2 3.8 4.3" />
    </>
  ),
  bottle: (
    <>
      <path d="M10 3.5h4v2.2c0 .8.6 1.2 1.1 1.7.7.7 1.1 1.5 1.1 2.6v8.6a2.4 2.4 0 0 1-2.4 2.4h-3.6a2.4 2.4 0 0 1-2.4-2.4V10c0-1.1.4-1.9 1.1-2.6.5-.5 1.1-.9 1.1-1.7V3.5Z" />
      <path d="M8 11h8" />
    </>
  ),
  coin: (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.6v8.8M14.6 9.6c-.6-.7-1.6-1-2.6-1-1.4 0-2.4.7-2.4 1.8 0 2.5 5 1.3 5 3.8 0 1.1-1 1.9-2.6 1.9-1 0-2-.3-2.6-1" />
    </>
  ),
  gem: (
    <>
      <path d="M12 3 5 9.2 12 21l7-11.8L12 3Z" />
      <path d="M5 9.2h14M12 3 9.4 9.2 12 21l2.6-11.8L12 3Z" />
    </>
  ),
  chest: (
    <>
      <path d="M3.8 10.5A2.5 2.5 0 0 1 6.3 8h11.4a2.5 2.5 0 0 1 2.5 2.5V18a1.5 1.5 0 0 1-1.5 1.5H5.3A1.5 1.5 0 0 1 3.8 18v-7.5Z" />
      <path d="M3.8 13h16.4M10.5 13v3h3v-3" />
      <path d="M6.5 8V6.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2V8" />
    </>
  ),
  star: <path d="m12 3.8 2.4 5.2 5.6.7-4.1 3.9 1.1 5.6L12 16.5l-5 2.7 1.1-5.6L4 9.7l5.6-.7L12 3.8Z" />,
  scroll: (
    <>
      <path d="M6.5 4.5h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z" />
      <path d="M8 8.5h6M8 12h6M8 15.5h3.5" />
    </>
  ),
  home: (
    <>
      <path d="M4.5 10.5 12 4l7.5 6.5V19a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-8.5Z" />
      <path d="M9.8 20v-5.4h4.4V20" />
    </>
  ),
  journey: (
    <>
      <path d="M5 19c3-1.5 3.5-4 1.5-5.5S3.5 10 6 8.2 12 6.5 13.5 5" />
      <circle cx="16" cy="4.5" r="1.6" />
      <circle cx="5.5" cy="19.5" r="1.6" />
    </>
  ),
  breathe: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 5.4a6.6 6.6 0 0 1 6.6 6.6M12 18.6A6.6 6.6 0 0 1 5.4 12" />
    </>
  ),
  book: (
    <>
      <path d="M4.5 5.5A2 2 0 0 1 6.5 4H19v14.5H6.5a2 2 0 0 0-2 2v-15Z" />
      <path d="M4.5 18.5A2 2 0 0 1 6.5 17H19" />
    </>
  ),
  more: (
    <>
      <circle cx="6" cy="12" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="18" cy="12" r="1.4" />
    </>
  ),
  back: <path d="M14.5 5 8 12l6.5 7" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2M12 18.5v2M20.5 12h-2M5.5 12h-2M18 6l-1.4 1.4M7.4 16.6 6 18M18 18l-1.4-1.4M7.4 7.4 6 6" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  plus: <path d="M12 5.5v13M5.5 12h13" />,
  shield: (
    <>
      <path d="M12 3.5 5 6v6.2c0 4 2.9 7 7 8.3 4.1-1.3 7-4.3 7-8.3V6l-7-2.5Z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </>
  ),
  phone: <path d="M6.5 3.8h3l1.4 3.6-2 1.5a11.5 11.5 0 0 0 5.2 5.2l1.5-2 3.6 1.4v3a2 2 0 0 1-2.2 2C10.6 18 6 13.4 4.5 6a2 2 0 0 1 2-2.2Z" />,
  refresh: (
    <>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5" />
      <path d="M19.5 4.5V9H15" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
};

/** Glyphs that read better filled than stroked. */
const FILLED = new Set<GlyphName>(['spark', 'star', 'moon']);

export function Glyph({ name, size = 20, label, ...rest }: Props) {
  const filled = FILLED.has(name);
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      stroke-width={1.7}
      stroke-linecap="round"
      stroke-linejoin="round"
      role={label ? 'img' : 'presentation'}
      aria-hidden={label ? undefined : 'true'}
      aria-label={label}
      {...rest}
    >
      {PATHS[name]}
    </svg>
  );
}
