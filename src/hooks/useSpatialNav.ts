import { useCallback, useEffect, useRef, useState } from 'react';

type Dir = 'up' | 'down' | 'left' | 'right';

export interface NavFocus {
  /** stable focus id, e.g. "row-favorites:3" */
  id: string;
  /** element ref, auto-bound by helper */
  el?: HTMLElement | null;
}

function rectOf(el: HTMLElement | null): DOMRect | null {
  return el ? el.getBoundingClientRect() : null;
}

function center(r: DOMRect) {
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/** Distance from candidate's center to the line extending from source center in `dir`. Lower = better. */
function candidateScore(src: DOMRect, cand: DOMRect, dir: Dir): number | null {
  const a = center(src);
  const b = center(cand);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const gap = Math.abs(dx) + Math.abs(dy);
  if (gap < 8) return null; // overlapping / same element
  switch (dir) {
    case 'left':
      if (dx > -4) return null;
      // must be more-left than vertical offset
      if (Math.abs(dx) < Math.abs(dy) * 0.6) return null;
      return Math.abs(dy) * 2 + Math.abs(dx);
    case 'right':
      if (dx < 4) return null;
      if (Math.abs(dx) < Math.abs(dy) * 0.6) return null;
      return Math.abs(dy) * 2 + Math.abs(dx);
    case 'up':
      if (dy > -4) return null;
      if (Math.abs(dy) < Math.abs(dx) * 0.6) return null;
      return Math.abs(dx) * 2 + Math.abs(dy);
    case 'down':
      if (dy < 4) return null;
      if (Math.abs(dy) < Math.abs(dx) * 0.6) return null;
      return Math.abs(dx) * 2 + Math.abs(dy);
  }
}

/**
 * TV remote style spatial navigation.
 * Elements opt in via `useNavFocus`-provided `bind(id)` returning data attrs;
 * we query the container for `[data-nav-id]` elements on each key press.
 */
export function useSpatialNav(containerRef: React.RefObject<HTMLElement | null>, opts?: {
  enabled?: boolean;
  initialId?: string;
  onEnter?: (id: string, el: HTMLElement) => void;
}) {
  const enabled = opts?.enabled ?? true;
  const [focusedId, setFocusedId] = useState<string>(opts?.initialId ?? '');
  const focusedIdRef = useRef(focusedId);
  focusedIdRef.current = focusedId;
  const onEnterRef = useRef(opts?.onEnter);
  onEnterRef.current = opts?.onEnter;

  const collect = useCallback((): { id: string; el: HTMLElement }[] => {
    const root = containerRef.current;
    if (!root) return [];
    return Array.from(root.querySelectorAll<HTMLElement>('[data-nav-id]')).filter((el) => {
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') return false;
      // element must be inside an enabled nav scope (skip ones in closed overlays)
      return el.closest('[data-nav-disabled="true"]') === null;
    }).map((el) => ({ id: el.dataset.navId!, el }));
  }, [containerRef]);

  const focusId = useCallback((id: string, smooth = true) => {
    setFocusedId(id);
    requestAnimationFrame(() => {
      const root = containerRef.current;
      if (!root) return;
      const el = root.querySelector<HTMLElement>(`[data-nav-id="${CSS.escape(id)}"]`);
      if (el) {
        el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'nearest', inline: 'nearest' });
        el.dispatchEvent(new CustomEvent('navfocus', { bubbles: false }));
      }
    });
  }, [containerRef]);

  const move = useCallback((dir: Dir) => {
    const items = collect();
    if (!items.length) return;
    const curId = focusedIdRef.current;
    const cur = items.find((i) => i.id === curId);
    if (!cur) {
      focusId(items[0].id);
      return;
    }
    const src = rectOf(cur.el);
    if (!src) return;
    let best: { id: string; score: number } | null = null;
    for (const item of items) {
      if (item.id === curId) continue;
      const r = rectOf(item.el);
      if (!r) continue;
      const s = candidateScore(src, r, dir);
      if (s !== null && (best === null || s < best.score)) {
        best = { id: item.id, score: s };
      }
    }
    if (best) focusId(best.id);
  }, [collect, focusId]);

  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      const key = e.key;
      const target = e.target as HTMLElement;
      // don't hijack typing in inputs
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (key === 'ArrowUp' || key === 'ArrowDown' || key === 'ArrowLeft' || key === 'ArrowRight') {
        e.preventDefault();
        move(key.slice(5).toLowerCase() as Dir);
      } else if (key === 'Enter' || key === 'Select' || key === ' ' || key === 'DPAD_CENTER' || e.keyCode === 23 || e.keyCode === 13 || e.keyCode === 66) {
        const curId = focusedIdRef.current;
        if (!curId) return;
        const el = (e.target as HTMLElement).ownerDocument?.querySelector<HTMLElement>(
          `[data-nav-id="${CSS.escape(curId)}"]`,
        );
        if (el) {
          e.preventDefault();
          el.click();
          onEnterRef.current?.(curId, el);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enabled, move]);

  // initial focus + refocus when focusedId target re-mounts (e.g. rows re-render)
  useEffect(() => {
    if (!enabled) return;
    const t = setTimeout(() => {
      if (!focusedIdRef.current) {
        const items = collect();
        if (items.length) focusId(opts?.initialId && items.some((i) => i.id === opts.initialId) ? opts.initialId : items[0].id, false);
      }
    }, 60);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  /** props to spread on a focusable element */
  const bind = useCallback((id: string, onClick?: () => void) => ({
    'data-nav-id': id,
    'data-focused': focusedId === id ? 'true' : 'false',
    tabIndex: -1,
    onClick,
    onMouseEnter: () => setFocusedId(id),
  }), [focusedId]);

  return { focusedId, focusId, bind, setFocusedId };
}

