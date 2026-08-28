import { render } from 'preact';
import { App } from './app';
import { InAppNotificationProvider, reminderFor, type NotificationProvider } from './notifications/provider';
import { getState, subscribe } from './state/store';
import { GUIDES_BY_ID } from './content/guides';
import './styles/app.css';

const root = document.getElementById('app');
if (root) render(<App />, root);

/* ---------------- Service worker ---------------- */

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {
      // Registration fails on http:// and in private windows. The app still works,
      // it simply will not be available offline, so there is nothing to report.
    });
  });
}

/* ---------------- Reminders ---------------- */

let banner: HTMLDivElement | null = null;

function showBanner(title: string, body: string) {
  banner?.remove();
  banner = document.createElement('div');
  banner.className = 'reminder';
  banner.setAttribute('role', 'status');
  banner.innerHTML = '<b></b><span></span>';
  banner.querySelector('b')!.textContent = title;
  banner.querySelector('span')!.textContent = body;
  banner.addEventListener('click', () => banner?.remove());
  document.body.appendChild(banner);
  window.setTimeout(() => banner?.remove(), 8000);
}

export const notifications: NotificationProvider = new InAppNotificationProvider((n) =>
  showBanner(n.title, n.body),
);

/** Rebuilds today's reminder whenever the reminder time changes. */
let lastReminderTime: string | null | undefined;
subscribe(() => {
  const { settings, profile, ready } = getState();
  if (!ready || !settings || !profile) return;
  if (settings.reminderTime === lastReminderTime) return;
  lastReminderTime = settings.reminderTime;

  const guideName = GUIDES_BY_ID[profile.guideId].name;
  const reminder = reminderFor(settings.reminderTime, guideName);
  if (reminder && settings.gentleNudges) void notifications.schedule(reminder);
});

/** Anything that fell due while the app was closed is shown once, on next open. */
void notifications.drainMissed().then((missed) => {
  const first = missed[0];
  if (first) showBanner(first.title, first.body);
});
