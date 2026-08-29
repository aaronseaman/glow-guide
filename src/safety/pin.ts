/**
 * A local privacy screen, not encryption or account security. The PIN gates the UI
 * so someone picking up the phone doesn't land straight in Sexy Time or a PHQ-9
 * history — it does not protect the IndexedDB data itself, which anyone with device
 * access and developer tools could still read. That's an honest limit, not a bug:
 * true encryption-at-rest is a much bigger undertaking this app doesn't attempt.
 *
 * The PIN itself is never stored — only a SHA-256 hash of it, via the Web Crypto API
 * already built into every browser this app targets.
 */
export async function hashPin(pin: string): Promise<string> {
  const bytes = new TextEncoder().encode(`glow-guide-pin:${pin}`);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function verifyPin(pin: string, hash: string): Promise<boolean> {
  return (await hashPin(pin)) === hash;
}

export function isValidPinFormat(pin: string): boolean {
  return /^\d{4,8}$/.test(pin);
}
