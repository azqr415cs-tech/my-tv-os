import { useEffect, useState } from 'react';
import { X, Wifi, Eye, EyeOff, Delete, Lock, Bell, Play } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { NOTIFICATIONS } from '@/data/content';
import { AppIcon } from '@/components/AppIcon';
import type { AppInfo, ChannelInfo } from '@/types';

export type ModalKind =
  | { type: 'wifi'; ssid: string }
  | { type: 'pin-setup' }
  | { type: 'pin-unlock' }
  | { type: 'notifications' }
  | { type: 'app'; app: AppInfo }
  | { type: 'channel'; ch: ChannelInfo }
  | null;

interface Props {
  modal: ModalKind;
  onClose: () => void;
  bind: (id: string, onClick?: () => void) => Record<string, unknown>;
  focusId: (id: string, smooth?: boolean) => void;
  onPinUnlocked: () => void;
}

function Backdrop({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex animate-fadeIn items-center justify-center">
      <div className="absolute inset-0 bg-black/65 backdrop-blur-md" onClick={onClose} />
      <div className="relative animate-popIn">{children}</div>
    </div>
  );
}

export function ModalHost({ modal, onClose, bind, focusId, onPinUnlocked }: Props) {
  const { t, setCurrentSsid, pin, setPin } = useApp();
  const [pwd, setPwd] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState(false);
  const [pinBuf, setPinBuf] = useState('');
  const [pinError, setPinError] = useState(false);

  useEffect(() => {
    setPwd(''); setError(false); setPinBuf(''); setPinError(false); setShowPwd(false);
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    if (modal.type === 'pin-setup' && pinBuf.length === 4) {
      const id = setTimeout(() => { setPin(pinBuf); onClose(); }, 350);
      return () => clearTimeout(id);
    }
    if (modal.type === 'pin-unlock' && pinBuf.length === 4) {
      if (pinBuf === pin) {
        const id = setTimeout(() => { onPinUnlocked(); onClose(); }, 300);
        return () => clearTimeout(id);
      }
      const id = setTimeout(() => { setPinError(true); setPinBuf(''); }, 250);
      return () => clearTimeout(id);
    }
  }, [pinBuf, modal, pin, setPin, onClose, onPinUnlocked]);

  if (!modal) return null;

  /* ---- WiFi password ---- */
  if (modal.type === 'wifi') {
    return (
      <Backdrop onClose={onClose}>
        <div className="w-[30rem] rounded-3xl border border-white/10 bg-ink-850/98 p-7 shadow-glass backdrop-blur-2xl">
          <div className="mb-5 flex items-start justify-between">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
                <Wifi className="h-7 w-7" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">{t('passwordFor')} {modal.ssid}</h3>
                <p className="text-xs text-frost-400">{t('enterPassword')}</p>
              </div>
            </div>
            <button {...bind('modal-close', onClose)} className="focusable rounded-xl p-2 text-frost-300"><X className="h-5 w-5" /></button>
          </div>
          <div className="relative">
            <input
              autoFocus
              type={showPwd ? 'text' : 'password'}
              value={pwd}
              onChange={(e) => { setPwd(e.target.value); setError(false); }}
              onKeyDown={(e) => { if (e.key === 'Enter' && pwd.length >= 8) (window as any).TvNative?.connectWifi(modal.ssid, pwd); setCurrentSsid(modal.ssid); if (e.key === 'Enter' && pwd.length < 8) setError(true); }}
              placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢"
              className={`w-full rounded-2xl border bg-white/[0.06] px-5 py-4 font-mono text-lg text-frost-100 outline-none transition-colors focus:border-accent-400/60 ${error ? 'border-rose-500' : 'border-white/10'}`}
            />
            <button onClick={() => setShowPwd((s) => !s)} className="absolute end-4 top-1/2 -translate-y-1/2 text-frost-400">
              {showPwd ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          {error && <p className="mt-2 text-xs font-semibold text-rose-400">{t('wrongPassword')}</p>}
          <div className="mt-6 flex gap-3">
            <button {...bind('modal-cancel', onClose)} className="focusable flex-1 rounded-2xl border border-white/10 bg-white/[0.05] py-3.5 text-sm font-bold text-frost-200">{t('cancel')}</button>
            <button
              {...bind('modal-connect', () => {
                if (pwd.length >= 8) { (window as any).TvNative?.connectWifi(modal.ssid, pwd); setCurrentSsid(modal.ssid); onClose(); } else setError(true);
              })}
              className="focusable flex-1 rounded-2xl bg-accent-500 py-3.5 text-sm font-bold text-ink-950"
            >
              {t('connect')}
            </button>
          </div>
        </div>
      </Backdrop>
    );
  }

  /* ---- PIN setup / unlock ---- */
  if (modal.type === 'pin-setup' || modal.type === 'pin-unlock') {
    const isSetup = modal.type === 'pin-setup';
    return (
      <Backdrop onClose={onClose}>
        <div className="w-[26rem] rounded-3xl border border-white/10 bg-ink-850/98 p-7 shadow-glass backdrop-blur-2xl">
          <div className="mb-6 flex items-start justify-between">
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
                <Lock className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">{isSetup ? t('pinTitle') : t('unlockSettings')}</h3>
                {!isSetup && <p className="text-xs text-frost-400">{t('enterPin')}</p>}
              </div>
            </div>
            <button {...bind('modal-close', onClose)} className="focusable rounded-xl p-2 text-frost-300"><X className="h-5 w-5" /></button>
          </div>

          <div className="mb-6 flex justify-center gap-4" dir="ltr">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-4 w-4 rounded-full border-2 transition-all duration-150 ${
                  pinError ? 'border-rose-500 bg-rose-500/40' :
                  i < pinBuf.length ? 'border-accent-400 bg-accent-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]' : 'border-white/25'
                }`}
              />
            ))}
          </div>
          {pinError && <p className="mb-3 text-center text-xs font-semibold text-rose-400">{t('wrongPin')}</p>}

          <div className="grid grid-cols-3 gap-3">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
              <button
                key={d}
                {...bind(`pin:${d}`, () => { setPinError(false); setPinBuf((b) => (b.length < 4 ? b + d : b)); })}
                className="focusable rounded-2xl border border-white/10 bg-white/[0.05] py-4 font-mono text-xl font-bold text-frost-100"
              >
                {d}
              </button>
            ))}
            <button {...bind('pin:clear', () => { setPinBuf(''); setPinError(false); })} className="focusable rounded-2xl border border-white/10 bg-white/[0.05] py-4 text-xs font-bold uppercase text-frost-300">{t('clear')}</button>
            <button
              {...bind('pin:0', () => { setPinError(false); setPinBuf((b) => (b.length < 4 ? b + '0' : b)); })}
              className="focusable rounded-2xl border border-white/10 bg-white/[0.05] py-4 font-mono text-xl font-bold text-frost-100"
            >0</button>
            <button {...bind('pin:del', () => setPinBuf((b) => b.slice(0, -1)))} className="focusable flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-frost-200">
              <Delete className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Backdrop>
    );
  }

  /* ---- Notifications ---- */
  if (modal.type === 'notifications') {
    return (
      <Backdrop onClose={onClose}>
        <div className="w-[34rem] rounded-3xl border border-white/10 bg-ink-850/98 p-7 shadow-glass backdrop-blur-2xl">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="flex items-center gap-2.5 text-xl font-bold text-white"><Bell className="h-5 w-5 text-accent-300" /> {t('notifications')}</h3>
            <button {...bind('modal-close', onClose)} className="focusable rounded-xl p-2 text-frost-300"><X className="h-5 w-5" /></button>
          </div>
          <div className="space-y-3">
            {NOTIFICATIONS.map((n, i) => (
              <div key={n.id} className={`rounded-2xl border p-4 ${i === 0 ? 'border-accent-400/25 bg-accent-500/[0.07]' : 'border-white/[0.07] bg-white/[0.04]'}`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent-300">{n.app}</span>
                  <span className="text-[11px] text-frost-400">{n.time}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-frost-100">{n.title}</p>
                <p className="text-xs text-frost-300">{n.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Backdrop>
    );
  }

  /* ---- App launch ---- */
  if (modal.type === 'app') {
    const a = modal.app;
    return (
      <Backdrop onClose={onClose}>
        <div className="w-[26rem] rounded-3xl border border-white/10 bg-ink-850/98 p-8 text-center shadow-glass backdrop-blur-2xl">
          <div className={`mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br ${a.color} shadow-glass`}>
            <AppIcon icon={a.icon} className="h-12 w-12 text-white" />
          </div>
          <h3 className="text-2xl font-extrabold text-white">{t(a.nameKey as never)}</h3>
          <p className="mt-2 text-sm text-frost-400">{a.size} آ· {t('installed')}</p>
          <div className="mt-6 flex gap-3">
            <button {...bind('modal-close', onClose)} className="focusable flex-1 rounded-2xl border border-white/10 bg-white/[0.05] py-3.5 text-sm font-bold text-frost-200">{t('close')}</button>
            <button {...bind('modal-launch', () => { onClose(); })} className="focusable flex flex-1 items-center justify-center gap-2 rounded-2xl bg-accent-500 py-3.5 text-sm font-bold text-ink-950">
              <Play className="h-4 w-4 fill-current" /> {t('launchApp')}
            </button>
          </div>
        </div>
      </Backdrop>
    );
  }

  /* ---- Channel watch ---- */
  if (modal.type === 'channel') {
    const ch = modal.ch;
    return (
      <Backdrop onClose={onClose}>
        <div className="w-[44rem] overflow-hidden rounded-3xl border border-white/10 bg-ink-850/98 shadow-glass backdrop-blur-2xl">
          <div className="relative h-64">
            <img src={ch.image} alt="" className="h-full w-full object-cover" draggable={false} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-850 via-transparent to-black/30" />
            <button {...bind('modal-close', onClose)} className="focusable absolute end-4 top-4 rounded-xl bg-black/50 p-2 text-white backdrop-blur-md"><X className="h-5 w-5" /></button>
            <span className="absolute start-4 top-4 flex items-center gap-1.5 rounded-md bg-rose-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
              <span className="relative flex h-1.5 w-1.5 live-dot text-white" /> {t('live')}
            </span>
            <div className="absolute bottom-4 start-5">
              <p className="font-mono text-xs font-bold text-accent-300">CH {ch.number}</p>
              <h3 className="text-2xl font-extrabold text-white">{ch.name}</h3>
              <p className="text-sm text-frost-200">{ch.program}</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-5">
            <span className="text-sm text-frost-300">{ch.viewers} {t('viewers')} آ· {t('nowPlaying')}</span>
            <button {...bind('modal-watch', onClose)} className="focusable flex items-center gap-2 rounded-2xl bg-accent-500 px-7 py-3 text-sm font-bold text-ink-950">
              <Play className="h-4 w-4 fill-current" /> {t('watchNow')}
            </button>
          </div>
        </div>
      </Backdrop>
    );
  }

  return null;
}
