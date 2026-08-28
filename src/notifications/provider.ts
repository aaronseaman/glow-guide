/**
 * Notification abstraction.
 *
 * iOS Safari cannot reliably wake a home-screen web app in the background without a
 * push server, so the shipped implementation is deliberately honest about that: it
 * shows reminders while the app is open, and queues anything missed until next launch.
 *
 * The interface is the point. Swapping in a web-push backend later means writing one
 * more class here and changing one line in main.tsx — no screen has to change.
 */
export interface AppNotification {
  id: string;
  title: string;
  body: string;
  at: number;
}

export interface NotificationProvider {
  readonly kind: string;
  /** Whether this provider can deliver when the app is closed. */
  readonly canDeliverInBackground: boolean;
  schedule(n: AppNotification): Promise<void>;
  cancel(id: string): Promise<void>;
  /** Anything due that was not delivered while the app was closed. */
  drainMissed(): Promise<AppNotification[]>;
}

const STORE_KEY = 'glow-guide:pending-notifications';

function read(): AppNotification[] {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) ?? '[]') as AppNotification[];
  } catch {
    return [];
  }
}

function write(items: AppNotification[]): void {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(items));
  } catch {
    /* storage full or blocked: reminders are additive, so failing silently is correct */
  }
}

/** The shipped provider. In-app only, with a catch-up on next open. */
export class InAppNotificationProvider implements NotificationProvider {
  readonly kind = 'in-app';
  readonly canDeliverInBackground = false;

  private timers = new Map<string, number>();
  private onFire: (n: AppNotification) => void;

  constructor(onFire: (n: AppNotification) => void) {
    this.onFire = onFire;
  }

  async schedule(n: AppNotification): Promise<void> {
    const items = read().filter((x) => x.id !== n.id);
    items.push(n);
    write(items);

    const delay = n.at - Date.now();
    if (delay <= 0) return;
    // setTimeout only survives while the tab is alive; drainMissed covers the rest.
    const MAX_TIMEOUT = 2_147_483_000; // setTimeout overflows past ~24.8 days
    const t = window.setTimeout(() => {
      this.onFire(n);
      void this.cancel(n.id);
    }, Math.min(delay, MAX_TIMEOUT));
    this.timers.set(n.id, t);
  }

  async cancel(id: string): Promise<void> {
    const t = this.timers.get(id);
    if (t) window.clearTimeout(t);
    this.timers.delete(id);
    write(read().filter((x) => x.id !== id));
  }

  async drainMissed(): Promise<AppNotification[]> {
    const now = Date.now();
    const items = read();
    const due = items.filter((n) => n.at <= now);
    write(items.filter((n) => n.at > now));
    return due;
  }
}

/** Builds today's reminder from the mother's chosen time, if she set one. */
export function reminderFor(time: string | null, guideName: string): AppNotification | null {
  if (!time) return null;
  const [h, m] = time.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  const at = new Date();
  at.setHours(h, m, 0, 0);
  if (at.getTime() < Date.now()) at.setDate(at.getDate() + 1);
  return {
    id: `daily-${at.toDateString()}`,
    title: 'Whenever you like',
    body: `${guideName} is in the garden. No rush.`,
    at: at.getTime(),
  };
}
