import type { NeedId } from '../db/types';

export interface Need {
  id: NeedId;
  label: string;
  /** Shown under the label on the picker. Written in the mother's voice, not the app's. */
  hint: string;
  /** Glyph id from src/icons/glyphs.tsx — never an emoji. */
  glyph: string;
  /** Which palette family the tile uses. */
  tone: 'violet' | 'pink' | 'gold' | 'blue' | 'leaf' | 'cream';
  /** Optional needs are hidden until the mother turns them on or the day allows them. */
  optional?: boolean;
}

export const NEEDS: Need[] = [
  {
    id: 'me',
    label: 'Me',
    hint: 'The person I was before, and still am.',
    glyph: 'spark',
    tone: 'violet',
  },
  {
    id: 'body',
    label: 'Body',
    hint: 'Food, water, rest, healing, movement.',
    glyph: 'leaf',
    tone: 'leaf',
  },
  {
    id: 'mind',
    label: 'Mind',
    hint: 'The loud thoughts and the heavy ones.',
    glyph: 'cloud',
    tone: 'blue',
  },
  {
    id: 'baby',
    label: 'Baby',
    hint: 'Being with them, not performing for them.',
    glyph: 'bottle',
    tone: 'cream',
  },
  {
    id: 'us',
    label: 'Us',
    hint: 'The other adult in this house.',
    glyph: 'heart',
    tone: 'pink',
  },
  {
    id: 'village',
    label: 'Village',
    hint: 'Everyone outside these four walls.',
    glyph: 'people',
    tone: 'gold',
  },
  {
    id: 'fun',
    label: 'Just for fun',
    hint: 'No reason at all. That is the reason.',
    glyph: 'sun',
    tone: 'gold',
    optional: true,
  },
];

export const NEEDS_BY_ID: Record<NeedId, Need> = Object.fromEntries(
  NEEDS.map((n) => [n.id, n]),
) as Record<NeedId, Need>;

/** What the mother can name as sitting underneath today's weather. */
export interface UnderneathTag {
  id: string;
  label: string;
  glyph: string;
  tone: Need['tone'];
  /** Hidden when partner content is suppressed for safety. */
  partnerRelated?: boolean;
}

export const UNDERNEATH_TAGS: UnderneathTag[] = [
  { id: 'tired', label: 'Tired', glyph: 'moon', tone: 'violet' },
  { id: 'baby', label: 'Baby', glyph: 'bottle', tone: 'cream' },
  { id: 'overwhelm', label: 'Overwhelm', glyph: 'cloud', tone: 'blue' },
  { id: 'partner', label: 'Partner', glyph: 'heart', tone: 'pink', partnerRelated: true },
  { id: 'body', label: 'My body', glyph: 'leaf', tone: 'leaf' },
  { id: 'guilt', label: 'Guilt', glyph: 'cloud', tone: 'violet' },
  { id: 'lonely', label: 'Lonely', glyph: 'people', tone: 'gold' },
  { id: 'money', label: 'Money', glyph: 'coin', tone: 'gold' },
  { id: 'work', label: 'Work', glyph: 'scroll', tone: 'blue' },
  { id: 'unsure', label: "I don't know", glyph: 'spark', tone: 'violet' },
];
