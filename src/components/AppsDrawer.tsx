import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, SearchX } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { APPS } from '@/data/content';
import { AppCard } from '@/components/cards';
import type { AppInfo } from '@/types';
import type { StringKey } from '@/i18n/strings';

const CATS: { key: 'all' | AppInfo['category']; labelKey: StringKey }[] = [
  { key: 'all', labelKey: 'all' },
  { key: 'media', labelKey: 'media' },
  { key: 'games', labelKey: 'games' },
  { key: 'music', labelKey: 'music' },
  { key: 'tools', labelKey: 'tools' },
];

interface Props {
  open: boolean;
  onClose: () => void;
  bind: (id: string, onClick?: () => void) => Record<string, unknown>;
  focusId: (id: string, smooth?: boolean) => void;
}

export function AppsDrawer({ open, onClose, bind, focusId }: Props) {
  const { t } = useApp();
  const [cat, setCat] = useState<'all' | AppInfo['category']>('all');
  const [q, setQ] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQ('');
      setCat('all');
      const id = setTimeout(() => focusId('drawer-close', false), 80);
      return () => clearTimeout(id);
    }
  }, [open, focusId]);

  const list = useMemo(() => {
    return APPS.filter((a) => (cat === 'all' ? true : a.category === cat)).filter((a) =>
      q ? t(a.nameKey as StringKey).toLowerCase().includes(q.toLowerCase()) : true,
    );
  }, [cat, q, t]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex animate-fadeIn flex-col bg-ink-950/92 backdrop-blur-2xl" data-nav-disabled={undefined}>
      <div className="flex items-center justify-between px-10 pt-7">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">{t('appsDrawer')}</h1>
          <p className="mt-1 text-sm text-frost-400">{APPS.length} {t('installed')}</p>
        </div>
        <button
          {...bind('drawer-close', onClose)}
          className="focusable flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-frost-100"
          title={t('close')}
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="mt-6 flex items-center gap-4 px-10">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-frost-400" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('searchApps')}
            className="h-13 w-full rounded-2xl border border-white/10 bg-white/[0.06] py-3.5 pe-4 ps-12 text-base text-frost-100 placeholder:text-frost-400 focus:border-accent-400/60 focus:outline-none"
          />
        </div>
        <div className="flex gap-2">
          {CATS.map((c) => (
            <button
              key={c.key}
              {...bind(`cat:${c.key}`, () => setCat(c.key))}
              data-active={cat === c.key}
              className={`focusable rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                cat === c.key
                  ? 'border-accent-400/50 bg-accent-500/25 text-accent-200'
                  : 'border-white/10 bg-white/[0.05] text-frost-300'
              }`}
            >
              {t(c.labelKey)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 flex-1 overflow-y-auto px-10 pb-10">
        {list.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-frost-400">
            <SearchX className="h-12 w-12" />
            <p className="text-lg font-medium">{t('noResults')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-5 gap-x-5 gap-y-8">
            {list.map((app) => (
              <div key={app.id} className="flex justify-center">
                <AppCard app={app} bind={bind} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
