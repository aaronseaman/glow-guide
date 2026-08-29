/**
 * Communication tools. Pure content, no storage of what she actually writes or says —
 * "Help Me Say This" builds a sentence locally in memory and is never auto-sent
 * anywhere; nothing here is a message log.
 */

/** The four blanks behind "Help Me Say This". Order matters — it's the sentence order. */
export interface SentenceBuilderField {
  id: 'when' | 'feel' | 'need' | 'ask';
  prompt: string;
  placeholder: string;
}

export const SENTENCE_BUILDER_FIELDS: SentenceBuilderField[] = [
  { id: 'when', prompt: 'When this happened...', placeholder: 'the dishes sat there all evening' },
  { id: 'feel', prompt: 'I felt...', placeholder: 'unseen, like I was the only one keeping track' },
  { id: 'need', prompt: 'What I need or would like is...', placeholder: 'for us to split the evening jobs without me asking' },
  { id: 'ask', prompt: 'Would you be willing to...', placeholder: 'take the kitchen after dinner most nights?' },
];

export function buildSentence(values: Record<string, string>): string {
  const when = values.when?.trim();
  const feel = values.feel?.trim();
  const need = values.need?.trim();
  const ask = values.ask?.trim();
  const parts: string[] = [];
  if (when) parts.push(`When ${when},`);
  if (feel) parts.push(`I felt ${feel}.`);
  if (need) parts.push(`What I need or would like is ${need}.`);
  if (ask) parts.push(`Would you be willing to ${ask}`);
  return parts.join(' ');
}

/** The six-step Conflict Reset flow. Short by design — usable mid-disagreement, not
 *  an essay to read while upset. */
export interface ConflictResetStep {
  id: string;
  question: string;
  hint?: string;
}

export const CONFLICT_RESET_STEPS: ConflictResetStep[] = [
  { id: 'happened', question: 'What happened?', hint: 'Just the facts, not the story about them yet.' },
  { id: 'feeling', question: 'What are you feeling?', hint: 'Name it plainly. Angry, scared, small, tired — whatever it actually is.' },
  { id: 'their-feeling', question: 'What might they be feeling?', hint: 'A guess is fine. This is not about being right.' },
  {
    id: 'pattern-check',
    question: 'Are you criticizing, being defensive, showing contempt, or shutting down right now?',
    hint: 'Honest answer only. See Watch For on the Breathe page for what each looks like.',
  },
  { id: 'outcome', question: 'What do you actually want to happen?', hint: 'Not "for them to admit it" — what you want next.' },
  { id: 'sentence', question: 'What is one respectful sentence you can say next?', hint: 'One sentence. Say it, don\u2019t perfect it.' },
];

/** Quick, tappable repair phrases — meant to interrupt an escalating moment, not to be read as a script. */
export interface RepairAttempt {
  id: string;
  text: string;
}

export const REPAIR_ATTEMPTS: RepairAttempt[] = [
  { id: 'repair-misunderstanding', text: 'I think we\u2019re misunderstanding each other.' },
  { id: 'repair-restart', text: 'Can I start that again?' },
  { id: 'repair-important', text: 'You\u2019re important to me. I don\u2019t want this to become a fight.' },
  { id: 'repair-understand-part', text: 'I understand part of what you\u2019re saying.' },
  { id: 'repair-overwhelmed', text: 'I\u2019m getting overwhelmed. Can we come back to this shortly?' },
  { id: 'repair-not-landing', text: 'This isn\u2019t coming out the way I mean it.' },
  { id: 'repair-my-part', text: 'I can see my part in this.' },
];
