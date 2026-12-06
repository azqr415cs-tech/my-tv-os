import { ChevronRight, ChevronLeft, LayoutGrid } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { APPS, CHANNELS, FAVORITE_IDS } from '@/data/content';
import { AppCard, ChannelCard } from '@/components/cards';
import type { ChannelInfo } from '@/types';

interface Props {
  bind: (id: string, onClick?: () => void) => Record<string, unknown>;
  onOpenAllApps: () => void;
  onWatchChannel: (ch: ChannelInfo) => void;
}

export function HomeRows({ bind, onOpenAllApps, onWatchChannel }: Props) {
  const { t, dir } = useApp();
  const favs = FAVORITE_IDS.map((id) => APPS.find((a) => a.id === id)!);
  const Chevron = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <div className="relative z-10 mt-8 space-y-9 pb-14">
      {/* Favorites row */}
      <section>
        <div className="mb-4 flex items-center justify-between px-10">
          <h2 className="text-xl font-bold tracking-tight text-white">{t('favorites')}</h2>
          <span className="text-xs font-medium text-frost-400">{favs.length} {t('installed')}</span>
        </div>
        <div className="flex gap-5 overflow-x-auto px-10 pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {favs.map((app) => (
            <AppCard key={app.id} app={app} bind={bind} />
          ))}
          {/* All apps tile */}
          <button
            {...bind('app:__all', onOpenAllApps)}
            className="focusable group flex flex-col items-center gap-3 rounded-2xl"
          >
            <div className="flex h-40 w-40 items-center justify-center rounded-3xl border border-dashed border-white/20 bg-white/[0.04] backdrop-blur-sm transition-colors duration-200 group-hover:bg-white/[0.08]">
              <LayoutGrid className="h-12 w-12 text-frost-300" />
            </div>
            <span className="text-sm font-medium text-frost-200">{t('allApps')}</span>
          </button>
        </div>
      </section>

      {/* Live TV row */}
      <section>
        <div className="mb-4 flex items-center justify-between px-10">
          <h2 className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-white">
            {t('liveTv')}
            <span className="flex items-center gap-1.5 rounded-md bg-rose-600/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              <span className="relative flex h-1.5 w-1.5 live-dot text-white" />
              {t('live')}
            </span>
          </h2>
          <span className="text-xs font-medium text-frost-400">{CHANNELS.length} {t('live')}</span>
        </div>
        <div className="flex gap-5 overflow-x-auto px-10 pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CHANNELS.map((ch) => (
            <ChannelCard key={ch.id} ch={ch} bind={bind} onWatch={onWatchChannel} />
          ))}
        </div>
      </section>
    </div>
  );
}
