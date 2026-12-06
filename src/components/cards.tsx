import { AppIcon } from '@/components/AppIcon';
import { useApp } from '@/state/AppContext';
import type { StringKey } from '@/i18n/strings';
import type { AppInfo, ChannelInfo } from '@/types';

export function AppCard({
  app, bind, size = 'lg',
}: {
  app: AppInfo;
  bind: (id: string, onClick?: () => void) => Record<string, unknown>;
  size?: 'lg' | 'sm';
}) {
  const { t } = useApp();
  const w = size === 'lg' ? 'h-40 w-40' : 'h-32 w-32';
  return (
    <button
      {...bind(`app:${app.id}`, undefined)}
      className="focusable group flex flex-col items-center gap-3 rounded-2xl"
      title={t(app.nameKey as StringKey)}
    >
      <div
        className={`${w} flex items-center justify-center rounded-3xl bg-gradient-to-br ${app.color} shadow-glass transition-transform duration-200`}
      >
        <AppIcon icon={app.icon} className="h-1/2 w-1/2 text-white drop-shadow-lg transition-transform duration-200" />
      </div>
      <span className="max-w-[9.5rem] truncate text-sm font-medium text-frost-200">{t(app.nameKey as StringKey)}</span>
    </button>
  );
}

export function ChannelCard({
  ch, bind, onWatch,
}: {
  ch: ChannelInfo;
  bind: (id: string, onClick?: () => void) => Record<string, unknown>;
  onWatch: (ch: ChannelInfo) => void;
}) {
  const { t } = useApp();
  return (
    <button
      {...bind(`ch:${ch.id}`, () => onWatch(ch))}
      className="focusable group w-72 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-ink-800/80 text-start shadow-glass"
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={ch.image}
          alt=""
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-300 group-data-[focused=true]:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
        <span className="absolute start-3 top-3 flex items-center gap-1.5 rounded-md bg-rose-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
          <span className="relative flex h-1.5 w-1.5 text-white live-dot" />
          {t('live')}
        </span>
        <span className="absolute end-3 top-3 rounded-md bg-black/60 px-2 py-0.5 font-mono text-[11px] font-bold text-accent-300 backdrop-blur-sm">
          {ch.number}
        </span>
        {/* scanline effect for "live preview" */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />
        <div className="absolute bottom-2.5 start-3 end-3">
          <p className="truncate text-xs font-semibold text-white">{ch.program}</p>
          <p className="text-[11px] text-frost-300">{ch.viewers} {t('viewers')}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 px-4 py-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-500/20">
          <AppIcon icon="tv" className="h-4 w-4 text-accent-300" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-frost-100">{ch.name}</p>
          <p className="text-[11px] capitalize text-frost-400">{ch.category}</p>
        </div>
      </div>
    </button>
  );
}
