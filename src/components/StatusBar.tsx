import { useState } from 'react';
import { Wifi, WifiOff, Bluetooth, BluetoothOff, Bell, Settings, Sun, ChevronDown, Languages } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { useClock, fmtTime, fmtDate } from '@/hooks/useClock';
import { NOTIFICATIONS } from '@/data/content';

type StatusTarget = 'settings-network' | 'settings-bluetooth' | 'notifications' | 'settings';

interface Props {
  bind: (id: string, onClick?: () => void) => Record<string, unknown>;
  onOpen: (o: StatusTarget) => void;
}

export function StatusBar({ bind, onOpen }: Props) {
  const { t, lang, toggleLang, wifiOn, btOn, currentSsid } = useApp();
  const now = useClock();
  const [hoverNotif, setHoverNotif] = useState(false);

  const iconCls = (active: boolean) =>
    `focusable flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-200 ${
      active
        ? 'border-white/10 bg-white/[0.06] text-frost-100 hover:bg-white/10'
        : 'border-white/5 bg-white/[0.03] text-frost-400/60'
    }`;

  return (
    <header className="relative z-20 flex items-center justify-between px-10 pt-5">
      {/* left: clock + weather */}
      <div className="flex items-center gap-6">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-4xl font-bold tracking-tight text-white" dir="ltr">
            {fmtTime(now, lang)}
          </span>
          <span className="text-sm font-medium text-frost-300">{fmtDate(now, lang)}</span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 backdrop-blur-md">
          <Sun className="h-5 w-5 text-amber-400" />
          <span className="text-sm font-semibold text-frost-100">24آ°C</span>
          <span className="text-sm text-frost-300">{lang === 'ar' ? 'ظ…ط´ظ…ط³' : 'Sunny'}</span>
        </div>
      </div>

      {/* right: status icons */}
      <div className="flex items-center gap-2.5">
        <button
          {...bind('status-lang', toggleLang)}
          className="focusable flex h-11 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3.5 text-sm font-semibold text-frost-100 transition-all duration-200"
          title={t('language')}
        >
          <Languages className="h-5 w-5 text-accent-400" />
          {lang === 'en' ? 'EN' : 'ط¹'}
        </button>

        <button {...bind('status-wifi', () => { setWifiModal(true); scanNow(); })} className={iconCls(wifiOn)} title={t('wifi')}>
          {wifiOn ? <Wifi className="h-5 w-5" /> : <WifiOff className="h-5 w-5" />}
        </button>

        <button {...bind('status-bt', () => onOpen('settings-bluetooth'))} className={iconCls(btOn)} title={t('bluetooth')}>
          {btOn ? <Bluetooth className="h-5 w-5" /> : <BluetoothOff className="h-5 w-5" />}
        </button>

        <div className="relative">
          <button
            {...bind('status-notif', () => onOpen('notifications'))}
            className={iconCls(true)}
            title={t('notifications')}
            onMouseEnter={() => setHoverNotif(true)}
            onMouseLeave={() => setHoverNotif(false)}
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
              {NOTIFICATIONS.length}
            </span>
          </button>
          {hoverNotif && (
            <div className="pointer-events-none absolute end-0 top-14 w-64 animate-popIn rounded-xl border border-white/10 bg-ink-800/95 p-3 shadow-glass backdrop-blur-xl">
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-frost-300">{t('notifications')}</p>
              {NOTIFICATIONS.slice(0, 2).map((n) => (
                <div key={n.id} className="mb-1.5 rounded-lg bg-white/[0.05] px-2.5 py-2">
                  <p className="text-xs font-semibold text-frost-100">{n.title}</p>
                  <p className="truncate text-[11px] text-frost-300">{n.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <button {...bind('status-settings', () => { setWifiModal(true); scanNow(); })} className={iconCls(true)} title={t('settings')}>
          <Settings className="h-5 w-5" />
        </button>

        <div className="ms-2 flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2" title={currentSsid ?? t('disconnected')}>
          <ChevronDown className="h-3.5 w-3.5 rotate-180 text-frost-400" />
          <span className="text-xs font-medium text-frost-300">{t('welcome')} آ· User</span>
        </div>
      </div>
    {wifiModal && (<div style={{position:'fixed',inset:0,zIndex:999999,backgroundColor:'#070a12',color:'#fff',padding:'32px',display:'flex',flexDirection:'column',gap:'16px',overflowY:'auto'}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}><h2 style={{fontSize:'24px',fontWeight:'bold'}}>شبكات الواي فاي الحقيقية</h2><div style={{display:'flex',gap:'10px'}}><button onClick={scanNow} style={{padding:'10px 18px',borderRadius:'12px',backgroundColor:'#0ea5e9',color:'#000',fontWeight:'bold'}}>بحث عن الشبكات</button><button onClick={()=>(window as any).TvNative?.openWifi()} style={{padding:'10px 18px',borderRadius:'12px',backgroundColor:'#334155',color:'#fff',fontWeight:'bold'}}>واي فاي الشاشة</button><button onClick={()=>setWifiModal(false)} style={{padding:'10px 18px',borderRadius:'12px',backgroundColor:'#ef4444',color:'#fff',fontWeight:'bold'}}>إغلاق</button></div></div><div style={{display:'flex',flexDirection:'column',gap:'10px'}}>{(nets.length?nets:[{ssid:'اضغط بحث عن الشبكات أو واي فاي الشاشة'}]).map((n:any,i:number)=>(<button key={i} onClick={()=>{const p=window.prompt('أدخل رمز شبكة: '+n.ssid);if(p!==null){(window as any).TvNative?.connectWifi(n.ssid,p);setWifiModal(false);}}} style={{padding:'16px',borderRadius:'14px',backgroundColor:'#1e293b',border:'1px solid #38bdf8',color:'#fff',textAlign:'right',fontSize:'18px',display:'flex',justifyContent:'space-between'}}><span>{n.ssid}</span><span>اتصال 📶</span></button>))}</div></div>)}</header>
  );
}

