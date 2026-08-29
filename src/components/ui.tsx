import type { ComponentChildren, JSX } from 'preact';
import { useEffect, useRef, useState } from 'preact/hooks';
import { Glyph, type GlyphName } from '../icons/Glyph';

/* ------------------------------------------------------------------ *
 * Art
 * ------------------------------------------------------------------ */

/**
 * Renders a generated art asset. Until the PNG/WebP files produced from
 * ART_ASSET_PROMPTS.md are dropped into /public/art, this shows a soft violet
 * placeholder carrying the asset id, so the app is fully usable before the art
 * pipeline has been run.
 */
export function Art({
  id,
  alt,
  width,
  height,
  className,
}: {
  id: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}art/${id}.webp`;

  if (failed) {
    return (
      <div
        class={`art-placeholder ${className ?? ''}`}
        style={{ width: width ? `${width}px` : undefined, aspectRatio: width && height ? `${width}/${height}` : '1 / 1' }}
        role="img"
        aria-label={alt}
      >
        <Glyph name="spark" size={22} />
        <span>{id}</span>
      </div>
    );
  }

  return (
    <img
      class={`art ${className ?? ''}`}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

/* ------------------------------------------------------------------ *
 * Buttons
 * ------------------------------------------------------------------ */

type ButtonProps = JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'quiet' | 'affirm' | 'crisis';
  glyph?: GlyphName;
  full?: boolean;
};

export function Button({ variant = 'primary', glyph, full, children, ...rest }: ButtonProps) {
  return (
    <button class={`btn btn--${variant} ${full ? 'btn--full' : ''}`} {...rest}>
      {glyph && <Glyph name={glyph} size={18} />}
      <span>{children}</span>
    </button>
  );
}

/* ------------------------------------------------------------------ *
 * Layout
 * ------------------------------------------------------------------ */

export function Screen({
  title,
  onBack,
  action,
  children,
}: {
  title?: string;
  onBack?: () => void;
  action?: ComponentChildren;
  children: ComponentChildren;
}) {
  return (
    <div class="screen">
      {(title || onBack || action) && (
        <header class="screen__bar">
          {onBack ? (
            <button class="icon-btn" onClick={onBack} aria-label="Go back">
              <Glyph name="back" size={22} />
            </button>
          ) : (
            <span class="icon-btn icon-btn--ghost" />
          )}
          <h1 class="screen__title">{title}</h1>
          <span class="screen__action">{action}</span>
        </header>
      )}
      <div class="screen__body">{children}</div>
    </div>
  );
}

export function Card({
  children,
  tone = 'plain',
  as = 'div',
  ...rest
}: {
  children: ComponentChildren;
  tone?: 'plain' | 'soft' | 'deep' | 'warm';
  as?: 'div' | 'section';
} & JSX.HTMLAttributes<HTMLDivElement>) {
  const Tag = as as 'div';
  return (
    <Tag class={`card card--${tone}`} {...rest}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ *
 * Guide speech
 * ------------------------------------------------------------------ */

export function GuideBubble({ text, artId, name }: { text: string; artId: string; name: string }) {
  return (
    <div class="bubble-row">
      <div class="bubble">{text}</div>
      <Art id={`${artId}-idle-front`} alt={`${name}, your guide`} width={92} height={92} className="bubble-guide" />
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Currency
 * ------------------------------------------------------------------ */

export function Purse({ coins, gems, hidden }: { coins: number; gems: number; hidden?: boolean }) {
  if (hidden) return null;
  return (
    <div class="purse">
      <span class="purse__chip">
        <Glyph name="coin" size={16} label="Coins" />
        <b>{coins.toLocaleString()}</b>
      </span>
      <span class="purse__chip purse__chip--gem">
        <Glyph name="gem" size={16} label="Gems" />
        <b>{gems.toLocaleString()}</b>
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Reward burst — a brief "+N coins" toast, distinct from the milestone/
 * birthday celebration sheet, used anywhere a small currency gain should be
 * visible without interrupting the flow.
 * ------------------------------------------------------------------ */

export function RewardBurst({
  coins,
  gems,
  onDone,
}: {
  coins: number;
  gems: number;
  onDone: () => void;
}) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 1600);
    return () => window.clearTimeout(t);
  }, [onDone]);

  if (coins <= 0 && gems <= 0) return null;

  return (
    <div class="reward-burst" role="status" aria-live="polite">
      {coins > 0 && (
        <span class="reward-burst__chip">
          <Glyph name="coin" size={15} label="Coins earned" />+{coins}
        </span>
      )}
      {gems > 0 && (
        <span class="reward-burst__chip reward-burst__chip--gem">
          <Glyph name="gem" size={15} label="Gems earned" />+{gems}
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Sheet
 * ------------------------------------------------------------------ */

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ComponentChildren;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    ref.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div class="sheet-backdrop" onClick={onClose}>
      <div
        class="sheet"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={ref}
        onClick={(e) => e.stopPropagation()}
      >
        <div class="sheet__grip" />
        <div class="sheet__head">
          <h2>{title}</h2>
          <button class="icon-btn" onClick={onClose} aria-label="Close">
            <Glyph name="close" size={20} />
          </button>
        </div>
        <div class="sheet__body">{children}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Choice tiles
 * ------------------------------------------------------------------ */

export function Tile({
  label,
  hint,
  glyph,
  tone = 'violet',
  selected,
  onClick,
}: {
  label: string;
  hint?: string;
  glyph: GlyphName;
  tone?: string;
  selected?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      class={`tile tile--${tone} ${selected ? 'is-selected' : ''}`}
      onClick={onClick}
      aria-pressed={selected ? 'true' : 'false'}
    >
      <span class="tile__glyph">
        <Glyph name={glyph} size={22} />
      </span>
      <span class="tile__label">{label}</span>
      {hint && <span class="tile__hint">{hint}</span>}
    </button>
  );
}

/* ------------------------------------------------------------------ *
 * Tab bar
 * ------------------------------------------------------------------ */

export interface Tab {
  id: string;
  label: string;
  glyph: GlyphName;
}

export function TabBar({
  tabs,
  active,
  onSelect,
}: {
  tabs: Tab[];
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <nav class="tabbar" aria-label="Main">
      {tabs.map((t) => (
        <button
          key={t.id}
          class={`tabbar__tab ${active === t.id ? 'is-active' : ''}`}
          onClick={() => onSelect(t.id)}
          aria-current={active === t.id ? 'page' : undefined}
        >
          <Glyph name={t.glyph} size={22} />
          <span>{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
