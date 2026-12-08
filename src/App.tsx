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

function SplashScreen({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 3000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div dir="rtl" className="flex h-full w-full flex-col items-center justify-center bg-[#05070d] text-white">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl border border-sky-400/30 bg-sky-500/10">
        <span className="text-4xl font-black tracking-wider text-sky-400">TV</span>
      </div>
      <h1 className="mb-3 text-5xl font-black tracking-wide text-white">مطور النظام</h1>
      <p className="text-xl font-medium tracking-widest text-sky-300/80">MY TV OS • نظام التلفاز الذكي</p>
    </div>
  );
}

function TV() {
  const { t, dir, pin } = useApp();
  const screenRef = useRef<HTMLDivElement>(null);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [settingsView, setSettingsView] = useState<SectionId | null>(null);
  const [modal, setModal] = useState<ModalKind>(null);
  const [toast, setToast] = useState<string | null>(null);

  const { focusId, bind } = useSpatialNav(screenRef, { enabled: !modal, initialId: 'hero-launch' });

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    (window as any).__handleTvBack = () => {
      if (modal) { setModal(null); return; }
      if (overlay) { setOverlay(null); setSettingsView(null); return; }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Backspace' || e.key === 'GoBack') {
        e.preventDefault();
        (window as any).__handleTvBack();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal, overlay]);

  const openSettings = useCallback((view: SectionId = 'network') => {
    setSettingsView(view);
    setOverlay('settings');
    setTimeout(() => focusId('set:close-root', false), 60);
  }, [focusId]);

  const handleHomeAction = useCallback(async (id: string) => {
    if (id.startsWith('app:')) {
      const appId = id.slice(4);
      if (appId === '__all') { setOverlay('apps'); return; }
      if (appId === 'settings') { openSettings('network'); return; }
      if (appId === 'hero') {
        const opened = await launchRealTvApp('youtube');
        if (!opened) showToast(t('nowPlaying') + ': ' + t('heroTitle'));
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
    }
  }, [openSettings, showToast, t]);

  const handleGlobalClick = useCallback(async (e: React.MouseEvent) => {
    const target = (e.target as HTMLElement).closest('[data-nav-id]') as HTMLElement | null;
    if (!target) return;
    const navId = target.getAttribute('data-nav-id') || '';
    if (navId === 'status-wifi' || navId === 'status-settings') { e.stopPropagation(); openSettings('network'); return; } if (navId === 'status-bt') { e.stopPropagation(); openSettings('bluetooth'); return; } if (navId.startsWith('app:') && navId !== 'app:__all' && navId !== 'app:settings') {
      e.stopPropagation();
      await handleHomeAction(navId);
    }
  }, [handleHomeAction]);

  return (
    <div ref={screenRef} dir={dir} onClickCapture={handleGlobalClick} className="relative flex h-full w-full flex-col overflow-hidden bg-[#070a12]">
      <StatusBar bind={bind} onOpen={(o) => {
        if (o === 'notifications') setModal({ type: 'notifications' });
        else openSettings(o === 'bluetooth' ? 'bluetooth' : 'network');
      }} />
      <main className="relative z-10 flex-1 overflow-y-auto" data-nav-disabled={overlay ? 'true' : undefined}>
        <HeroBanner bind={bind} onLaunchApp={(appId) => handleHomeAction(appId === 'hero' ? 'app:hero' : 'app:info')} />
        <HomeRows bind={bind} onOpenAllApps={() => setOverlay('apps')} onWatchChannel={(ch: ChannelInfo) => setModal({ type: 'channel', ch })} />
      </main>
      <footer className="pointer-events-none absolute bottom-4 z-10 w-full text-center">
        <span className="rounded-full border border-white/10 bg-ink-900/90 px-5 py-2 text-xs text-frost-300">{t('remoteHint')}</span>
      </footer>
      <div data-nav-disabled={overlay === 'apps' ? undefined : 'true'} style={{ display: overlay === 'apps' ? undefined : 'none' }}>
        <AppsDrawer open={overlay === 'apps'} onClose={() => setOverlay(null)} bind={bind} focusId={focusId} />
      </div>
      {overlay === 'settings' && (<div style={{position:'fixed',inset:0,zIndex:99999,backgroundColor:'#070a12',color:'#fff',padding:'32px',display:'flex',flexDirection:'column',gap:'16px',overflowY:'auto'}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><h2 style={{fontSize:'24px',fontWeight:'bold'}}>إعدادات الواي فاي والشبكة</h2><div style={{display:'flex',gap:'10px'}}><button onClick={()=>{try{const r=JSON.parse((window as any).TvNative?.scanWifi()||'[]');alert('تم العثور على '+r.length+' شبكة');setOverlay(null);setTimeout(()=>setOverlay('settings'),50);}catch{}}} style={{padding:'10px 18px',borderRadius:'12px',backgroundColor:'#0ea5e9',color:'#000',fontWeight:'bold'}}>تحديث الشبكات</button><button onClick={()=>(window as any).TvNative?.openWifi()} style={{padding:'10px 18px',borderRadius:'12px',backgroundColor:'#334155',color:'#fff',fontWeight:'bold'}}>واي فاي الشاشة</button><button onClick={()=>setOverlay(null)} style={{padding:'10px 18px',borderRadius:'12px',backgroundColor:'#ef4444',color:'#fff',fontWeight:'bold'}}>إغلاق</button></div></div><div style={{display:'flex',flexDirection:'column',gap:'10px'}}>{(()=>{try{const list=JSON.parse((window as any).TvNative?.scanWifi()||'[]');return list.length?list:[{ssid:'اضغط تحديث الشبكات أو واي فاي الشاشة',strength:3}];}catch{return [{ssid:'اضغط واي فاي الشاشة للاتصال',strength:3}];}})().map((n:any,i:number)=>(<button key={i} onClick={()=>{const p=window.prompt('أدخل رمز شبكة: '+n.ssid);if(p!==null){(window as any).TvNative?.connectWifi(n.ssid,p);setOverlay(null);}}} style={{padding:'16px',borderRadius:'14px',backgroundColor:'#1e293b',border:'1px solid #38bdf8',color:'#fff',textAlign:'right',fontSize:'18px',display:'flex',justifyContent:'space-between'}}><span>{n.ssid}</span><span>اتصال 📶</span></button>))}</div></div>)}
      <ModalHost modal={modal} onClose={() => setModal(null)} bind={bind} focusId={focusId} onPinUnlocked={() => setSettingsView('security')} />
      {toast && <div className="absolute bottom-20 start-1/2 z-[60] -translate-x-1/2 rounded-2xl border border-accent-400/30 bg-ink-850 px-6 py-3.5 text-sm font-semibold text-accent-200">{toast}</div>}
      {pin && <div className="pointer-events-none absolute end-10 bottom-16 z-10 flex items-center gap-1.5 rounded-full border border-mint-500/30 bg-mint-500/10 px-3 py-1.5 text-[11px] font-bold text-mint-400">{t('pinSet').split(' ')[0]}</div>}
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  return (
    <AppProvider>
      <div className="flex h-screen w-screen items-center justify-center bg-black">
        <div className="relative aspect-video h-full max-h-screen w-full max-w-[calc(100vh*16/9)] overflow-hidden bg-ink-950">
          {showSplash ? <SplashScreen onFinish={() => setShowSplash(false)} /> : <TV />}
        </div>
      </div>
    </AppProvider>
  );
}



