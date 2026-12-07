import { useCallback, useEffect, useRef, useState } from 'react';
import { useSpatialNav } from '@/hooks/useSpatialNav';
import { AppProvider, useApp } from '@/state/AppContext';
import { StatusBar } from '@/components/StatusBar';
import { HeroBanner } from '@/components/HeroBanner';
import { HomeRows } from '@/components/HomeRows';
import { AppsDrawer } from '@/components/AppsDrawer';
import { SettingsPanel } from '@/components/SettingsPanel';
import { ModalHost, type ModalKind } from '@/components/ModalHost';
import { APPS } from '@/data/content';
import { launchRealTvApp } from './tvLauncher';
import type { ChannelInfo, Overlay, SectionId } from '@/types';

function TV() {
  const { t, dir, pin } = useApp();
  const screenRef = useRef<HTMLDivElement>(null);

  const [overlay, setOverlay] = useState<Overlay>(null);
  const [settingsView, setSettingsView] = useState<SectionId | null>(null);
  const [modal, setModal] = useState<ModalKind>(null);
  const [toast, setToast] = useState<string | null>(null);

  const navEnabled = !modal;

  const {
    focusedId,
    focusId,
    bind,
  } = useSpatialNav(screenRef, {
    enabled: navEnabled,
    initialId: 'hero-launch',
  });

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' && e.key !== 'Backspace' && e.key !== 'GoBack') return;
      if (modal) { setModal(null); return; }
      if (overlay) { setOverlay(null); setSettingsView(null); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal, overlay]);

  const openSettings = useCallback(async (view: SectionId = 'network') => {
    if (view === 'network') {
      const opened = await launchRealTvApp('wifi');
      if (opened) return;
    } else if (view === 'bluetooth') {
      const opened = await launchRealTvApp('bluetooth');
      if (opened) return;
    } else {
      const opened = await launchRealTvApp('settings');
      if (opened) return;
    }
    setSettingsView(view);
    setOverlay('settings');
    setTimeout(() => focusId('set:close-root', false), 60);
  }, [focusId]);

  const handleHomeAction = useCallback(async (id: string) => {
    if (id.startsWith('app:')) {
      const appId = id.slice(4);
      if (appId === '__all') { setOverlay('apps'); return; }
      if (appId === 'hero') {
        const opened = await launchRealTvApp('youtube');
        if (!opened) showToast(`${t('nowPlaying')}: ${t('heroTitle')}`);
        return;
      }
      if (appId === 'info') {
        const opened = await launchRealTvApp('browser');
        if (!opened) showToast(t('watchTrailer'));
        return;
      }
      const opened = await launchRealTvApp(appId);
      if (!opened) {
        const app = APPS.find((a) => a.id === appId);
        if (app) setModal({ type: 'app', app });
      }
      return;
    }
  }, [showToast, t]);

  const handleGlobalClick = useCallback(async (e: React.MouseEvent) => {
    const target = (e.target as HTMLElement).closest('[data-nav-id]') as HTMLElement | null;
    if (!target) return;
    const navId = target.getAttribute('data-nav-id') || '';
    if (navId.startsWith('app:') && navId !== 'app:__all') {
      e.stopPropagation();
      await handleHomeAction(navId);
      return;
    }
    if (navId.includes('wifi') || navId.includes('network')) {
      e.stopPropagation();
      await launchRealTvApp('wifi');
      return;
    }
    if (navId.includes('bluetooth')) {
      e.stopPropagation();
      await launchRealTvApp('bluetooth');
      return;
    }
    if (navId.includes('settings')) {
      e.stopPropagation();
      await launchRealTvApp('settings');
      return;
    }
  }, [handleHomeAction]);

  return (
    <div
      ref={screenRef}
      dir={dir}
      onClickCapture={handleGlobalClick}
      className="relative flex h-full w-full flex-col overflow-hidden bg-ink-950"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -start-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-accent-500/[0.13] blur-[130px]" />
        <div className="absolute -end-32 top-1/3 h-[30rem] w-[30rem] rounded-full bg-indigo-600/[0.10] blur-[130px]" />
        <div className="absolute bottom-0 start-1/3 h-[26rem] w-[26rem] rounded-full bg-teal-500/[0.08] blur-[130px]" />
        <div className="absolute inset-0 tv-noise opacity-60" />
      </div>

      <StatusBar bind={bind} onOpen={(o) => {
        if (o === 'notifications') setModal({ type: 'notifications' });
        else openSettings(o === 'settings-network' ? 'network' : 'bluetooth');
      }} />

      <main className="relative z-10 flex-1 overflow-y-auto" data-nav-disabled={overlay ? 'true' : undefined}>
        <HeroBanner bind={bind} onLaunchApp={(appId) => handleHomeAction(appId === 'hero' ? 'app:hero' : 'app:info')} />
        <HomeRows
          bind={bind}
          onOpenAllApps={() => setOverlay('apps')}
          onWatchChannel={(ch: ChannelInfo) => setModal({ type: 'channel', ch })}
        />
      </main>

      <footer className="pointer-events-none absolute bottom-4 z-10 w-full text-center">
        <span className="rounded-full border border-white/10 bg-ink-900/70 px-5 py-2 text-xs text-frost-300 backdrop-blur-md">
          {t('remoteHint')}
        </span>
      </footer>

      <div data-nav-disabled={overlay === 'apps' ? undefined : 'true'} style={{ display: overlay === 'apps' ? undefined : 'none' }}>
        <AppsDrawer
          open={overlay === 'apps'}
          onClose={() => setOverlay(null)}
          bind={bind}
          focusId={focusId}
        />
      </div>

      <div data-nav-disabled={overlay === 'settings' ? undefined : 'true'} style={{ display: overlay === 'settings' ? undefined : 'none' }}>
        <SettingsPanel
          open={overlay === 'settings'}
          onClose={() => { setOverlay(null); setSettingsView(null); }}
          bind={bind}
          onNavigate={(s) => setSettingsView(s)}
          onRequestWifi={(ssid) => setModal({ type: 'wifi', ssid })}
          onRequestPinSetup={() => setModal({ type: 'pin-setup' })}
          onRequestPinUnlock={() => setModal({ type: 'pin-unlock' })}
        />
      </div>

      <ModalHost
        modal={modal}
        onClose={() => setModal(null)}
        bind={bind}
        focusId={focusId}
        onPinUnlocked={() => setSettingsView('security')}
      />

      {toast && (
        <div className="absolute bottom-20 start-1/2 z-[60] -translate-x-1/2 animate-popIn rounded-2xl border border-accent-400/30 bg-ink-850/95 px-6 py-3.5 text-sm font-semibold text-accent-200 shadow-glass backdrop-blur-xl">
          {toast}
        </div>
      )}

      {pin && (
        <div className="pointer-events-none absolute end-10 bottom-16 z-10 flex items-center gap-1.5 rounded-full border border-mint-500/30 bg-mint-500/10 px-3 py-1.5 text-[11px] font-bold text-mint-400">
          <LockSmall /> {t('pinSet').split(' ')[0]}
        </div>
      )}
    </div>
  );
}

function LockSmall() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

export default function App() {
  return (
    <AppProvider>
      <div className="flex h-screen w-screen items-center justify-center bg-black">
        <div className="relative aspect-video h-full max-h-screen w-full max-w-[calc(100vh*16/9)] overflow-hidden bg-ink-950 shadow-2xl">
          <TV />
        </div>
      </div>
    </AppProvider>
  );
}