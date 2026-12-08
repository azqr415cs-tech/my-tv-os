import { useState, useEffect } from 'react';
import {
  Wifi, Bluetooth, MonitorSmartphone, HardDrive, ShieldCheck, Languages, ChevronLeft, ChevronRight,
  Volume2, VolumeX, Sun, Volume1, RefreshCw, Download, CheckCircle2, Trash2, Lock, LockOpen, SignalHigh, SignalMedium, SignalLow, Cpu,
} from 'lucide-react';
import { useApp } from '@/state/AppContext';
import { NETWORKS as NETWORKS_LIST, BT_DEVICES as BT_LIST } from '@/data/content';
import { Toggle, Slider } from '@/components/controls';
import type { StringKey } from '@/i18n/strings';
import type { SectionId } from '@/types';

interface Props {
  open: boolean;
  onClose: () => void;
  bind: (id: string, onClick?: () => void) => Record<string, unknown>;
  onNavigate: (s: SectionId) => void;
  onRequestWifi: (ssid: string) => void;
  onRequestPinSetup: () => void;
  onRequestPinUnlock: () => void;
}

const SECTIONS: { id: SectionId; icon: React.ReactNode; titleKey: StringKey; descKey: StringKey }[] = [
  { id: 'network', icon: <Wifi className="h-5 w-5" />, titleKey: 'network', descKey: 'netDesc' },
  { id: 'bluetooth', icon: <Bluetooth className="h-5 w-5" />, titleKey: 'bt', descKey: 'btDesc' },
  { id: 'display', icon: <MonitorSmartphone className="h-5 w-5" />, titleKey: 'display', descKey: 'dispDesc' },
  { id: 'device', icon: <HardDrive className="h-5 w-5" />, titleKey: 'device', descKey: 'devDesc' },
  { id: 'security', icon: <ShieldCheck className="h-5 w-5" />, titleKey: 'security', descKey: 'secDesc' },
  { id: 'language', icon: <Languages className="h-5 w-5" />, titleKey: 'language', descKey: 'langDesc' },
];

function Row({ icon, title, sub, right, bindId, bind, onClick }: {
  icon: React.ReactNode; title: string; sub?: string; right?: React.ReactNode;
  bindId: string; bind: Props['bind']; onClick?: () => void;
}) {
  return (
    <button
      {...bind(bindId, onClick)}
      className="focusable flex w-full items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.04] p-4 text-start transition-all duration-200"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-semibold text-frost-100">{title}</span>
        {sub && <span className="block truncate text-xs text-frost-400">{sub}</span>}
      </span>
      {right ?? <ChevronRight className="h-5 w-5 shrink-0 text-frost-400 rtl:rotate-180" />}
    </button>
  );
}

export function SettingsPanel({ open, onClose, bind, onNavigate, onRequestWifi, onRequestPinSetup, onRequestPinUnlock }: Props) {
  const {
    t, lang, toggleLang, wifiOn, setWifiOn, btOn, setBtOn,
    brightness, setBrightness, volume, setVolume, muted, setMuted, picture, setPicture,
    currentSsid, pin, connectedBt: connectedBtIds, setConnectedBt, pairedBt: pairedBtIds, setPairedBt,
  } = useApp();
  const [view, setView] = useState<SectionId | null>('network'); const [realNets, setRealNets] = useState<any[]>([]); const refreshWifi = () => { try { const r = JSON.parse((window as any).TvNative?.scanWifi() || "[]"); if (r.length) setRealNets(r); } catch {} }; useEffect(() => { if (open) { refreshWifi(); const id = setInterval(refreshWifi, 3500); return () => clearInterval(id); } }, [open]);
  const [ram, setRam] = useState(68);
  const [cleaning, setCleaning] = useState(false);
  const [updState, setUpdState] = useState<'idle' | 'checking' | 'found' | 'downloading' | 'installed'>('idle');

  if (!open) return null;
  const Chevron = lang === 'ar' ? ChevronLeft : ChevronRight;

  const section = SECTIONS.find((s) => s.id === view);
  const title = section ? t(section.titleKey) : t('settingsTitle');

  const cleanRam = () => {
    setCleaning(true);
    setTimeout(() => {
      setRam((r) => Math.max(31, r - 26));
      setCleaning(false);
    }, 1600);
  };

  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 animate-fadeIn bg-black/55 backdrop-blur-sm" onClick={onClose} />
      <aside className="absolute end-0 top-0 flex h-full w-[30rem] animate-slideFromRight flex-col border-s border-white/10 bg-ink-900/95 shadow-glass backdrop-blur-2xl">
        {/* header */}
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-5">
          {view && (
            <button
              {...bind('set-back', () => setView(null))}
              className="focusable flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-frost-100"
              title={t('back')}
            >
              <Chevron className="h-5 w-5 rtl:rotate-180" />
            </button>
          )}
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-xl font-bold text-white">{title}</h2>
            {!view && <p className="text-xs text-frost-400">{t('settingsTitle')} آ· Nebula OS 4.1</p>}
          </div>
          <button
            {...bind('set-close', onClose)}
            className="focusable flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-frost-100"
            title={t('close')}
          >
            <ChevronRight className="h-5 w-5 rtl:rotate-180" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {/* ===== root menu ===== */}
          {view === null && (
            <div className="space-y-3">
              {SECTIONS.map((s, i) => (
                <div key={s.id}>
                  <Row
                    bindId={`set:${s.id}`}
                    bind={bind}
                    onClick={() => {
                      if (s.id === 'security' && pin) { onRequestPinUnlock(); return; }
                      onNavigate(s.id);
                      setView(s.id);
                    }}
                    icon={s.icon}
                    title={t(s.titleKey)}
                    sub={t(s.descKey)}
                    right={
                      s.id === 'language' ? (
                        <span className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-bold text-accent-300">
                          {lang === 'en' ? 'English' : 'ط§ظ„ط¹ط±ط¨ظٹط©'}
                        </span>
                      ) : s.id === 'network' && currentSsid ? (
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-mint-400">
                          <Wifi className="h-4 w-4" /> {t('connected')}
                        </span>
                      ) : undefined
                    }
                  />
                  {s.id === 'network' && (
                    <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
                      <span className="text-sm font-medium text-frost-200">{t('wifi')}</span>
                      <Toggle on={wifiOn} onChange={setWifiOn} label={t('wifi')} />
                    </div>
                  )}
                  {s.id === 'bluetooth' && (
                    <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
                      <span className="text-sm font-medium text-frost-200">{t('bluetooth')}</span>
                      <Toggle on={btOn} onChange={setBtOn} label={t('bluetooth')} />
                    </div>
                  )}
                  {s.id === 'language' && (
                    <div className="mt-3">
                      <button
                        {...bind('set:lang-toggle', toggleLang)}
                        className="focusable flex w-full items-center justify-between rounded-2xl border border-accent-400/30 bg-accent-500/10 px-4 py-3.5 text-start"
                      >
                        <span className="text-sm font-semibold text-accent-200">
                          {lang === 'en' ? 'ط§ظ„طھط¨ط¯ظٹظ„ ط¥ظ„ظ‰ ط§ظ„ط¹ط±ط¨ظٹط© (RTL)' : 'Switch to English (LTR)'}
                        </span>
                        <Languages className="h-5 w-5 text-accent-300" />
                      </button>
                    </div>
                  )}
                  {s.id === 'security' && !pin && i === SECTIONS.length - 1 && null}
                </div>
              ))}
            </div>
          )}

          {/* ===== network ===== */}
          {view === 'network' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.04] px-4 py-3.5">
                <span className="text-sm font-semibold text-frost-100">{t('wifi')}</span>
                <Toggle on={wifiOn} onChange={setWifiOn} label={t('wifi')} />
              </div>
              {wifiOn && (
                <>
                  {currentSsid && (
                    <div className="rounded-2xl border border-mint-500/30 bg-mint-500/10 p-4">
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-5 w-5 text-mint-400" />
                        <span className="text-sm font-bold text-mint-400">{t('connected2')}</span>
                        <span className="ms-auto font-mono text-sm font-semibold text-frost-100">{currentSsid}</span>
                      </div>
                    </div>
                  )}
                  <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-frost-400">{t('wifiNetworks')}</p>
                    <div className="space-y-2.5">
                      {(() => { try { const real = JSON.parse((window as any).TvNative?.scanWifi() || "[]"); return real.length ? real : NETWORKS_LIST; } catch { return NETWORKS_LIST; } })().map((n) => {
                        const Signal = n.strength === 3 ? SignalHigh : n.strength === 2 ? SignalMedium : SignalLow;
                        return (
                          <Row
                            key={n.id}
                            bindId={`wifi:${n.id}`}
                            bind={bind}
                            onClick={() => onRequestWifi(n.ssid)}
                            icon={<Signal className="h-5 w-5" />}
                            title={n.ssid}
                            sub={n.secured ? t('secured') : t('open')}
                            right={
                              currentSsid === n.ssid ? (
                                <span className="text-xs font-bold text-mint-400">{t('connected2')}</span>
                              ) : undefined
                            }
                          />
                        );
                      })}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-4">
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-semibold text-frost-100">{t('dataUsage')}</span>
                      <span className="font-mono font-bold text-accent-300">128 / 500 GB</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-[26%] rounded-full bg-gradient-to-r from-accent-600 to-accent-400" />
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ===== bluetooth ===== */}
          {view === 'bluetooth' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.04] px-4 py-3.5">
                <span className="text-sm font-semibold text-frost-100">{t('bluetooth')}</span>
                <Toggle on={btOn} onChange={setBtOn} label={t('bluetooth')} />
              </div>
              {btOn && (
                <>
                  <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-frost-400">{t('pairedDevices')}</p>
                    <div className="space-y-2.5">
                      {BT_LIST.filter((d) => pairedBtIds.includes(d.id)).map((d) => {
                        const isConnected = connectedBtIds.includes(d.id);
                        return (
                          <Row
                            key={d.id}
                            bindId={`bt:${d.id}`}
                            bind={bind}
                            onClick={() => {
                              setConnectedBt(isConnected ? connectedBtIds.filter((x) => x !== d.id) : [...connectedBtIds, d.id]);
                            }}
                            icon={<Bluetooth className="h-5 w-5" />}
                            title={d.name}
                            sub={isConnected ? t('connected3') : t('paired')}
                            right={
                              <span className={`text-xs font-bold ${isConnected ? 'text-mint-400' : 'text-frost-300'}`}>
                                {isConnected ? t('disconnect') : t('connect')}
                              </span>
                            }
                          />
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-frost-400">{t('availableDevices')}</p>
                    <div className="space-y-2.5">
                      {BT_LIST.filter((d) => !pairedBtIds.includes(d.id)).map((d) => (
                        <Row
                          key={d.id}
                          bindId={`bt:${d.id}`}
                          bind={bind}
                          onClick={() => setPairedBt([...pairedBtIds, d.id])}
                          icon={<Bluetooth className="h-5 w-5" />}
                          title={d.name}
                          sub={t('pair')}
                          right={<span className="text-xs font-bold text-accent-300">{t('pair')}</span>}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ===== display & sound ===== */}
          {view === 'display' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-5">
                <div className="mb-4 flex items-center gap-2.5">
                  <Sun className="h-5 w-5 text-amber-400" />
                  <span className="text-sm font-bold text-frost-100">{t('brightness')}</span>
                </div>
                <Slider value={brightness} onChange={setBrightness} iconLeft={<Sun className="h-4 w-4" />} />
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Volume2 className="h-5 w-5 text-accent-300" />
                    <span className="text-sm font-bold text-frost-100">{t('volume')}</span>
                  </div>
                  <Toggle on={!muted} onChange={(v) => setMuted(!v)} label={t('mute')} />
                </div>
                <Slider value={muted ? 0 : volume} onChange={(v) => { setVolume(v); if (v > 0) setMuted(false); }} iconLeft={muted ? <VolumeX className="h-4 w-4" /> : <Volume1 className="h-4 w-4" />} iconRight={
                  <button {...bind('vol-mute', () => setMuted(!muted))} className="focusable rounded-lg p-1 text-frost-300">
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                } />
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-5">
                <p className="mb-4 text-sm font-bold text-frost-100">{t('pictureMode')}</p>
                <div className="grid grid-cols-2 gap-3">
                  {(['standard', 'cinema', 'sports', 'vivid'] as const).map((m) => (
                    <button
                      key={m}
                      {...bind(`pic:${m}`, () => setPicture(m))}
                      data-active={picture === m}
                      className={`focusable rounded-xl border px-4 py-3.5 text-sm font-semibold transition-all duration-200 ${
                        picture === m
                          ? 'border-accent-400/60 bg-accent-500/20 text-accent-200'
                          : 'border-white/10 bg-white/[0.04] text-frost-300'
                      }`}
                    >
                      {t(m === 'standard' ? 'standard' : m === 'cinema' ? 'cinema' : m === 'sports' ? 'sports' : 'vivid')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ===== device & storage ===== */}
          {view === 'device' && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-bold text-frost-100">{t('storage')}</span>
                  <span className="font-mono text-xs text-frost-300">61.6 / 128 GB</span>
                </div>
                <div className="flex h-4 overflow-hidden rounded-full bg-white/10" dir="ltr">
                  <div className="h-full bg-gradient-to-r from-sky-500 to-sky-400" style={{ width: '24%' }} title={t('apps')} />
                  <div className="h-full bg-gradient-to-r from-amber-500 to-amber-400" style={{ width: '12%' }} title={t('photos')} />
                  <div className="h-full bg-gradient-to-r from-fuchsia-500 to-pink-400" style={{ width: '12%' }} title={t('system')} />
                </div>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-frost-300">
                  <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-sky-400" /> {t('apps')} 30.7 GB</span>
                  <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-amber-400" /> {t('photos')} 15.4 GB</span>
                  <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-fuchsia-400" /> {t('system')} 15.5 GB</span>
                </div>
                <p className="mt-3 text-xs text-frost-400">{t('available')}: 66.4 GB</p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Cpu className="h-5 w-5 text-mint-400" />
                    <span className="text-sm font-bold text-frost-100">{t('ram')}</span>
                  </div>
                  <span className="font-mono text-xs text-frost-300">{ram}% {t('used')}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${cleaning ? 'animate-pulse bg-amber-400' : 'bg-gradient-to-r from-mint-500 to-mint-400'}`}
                    style={{ width: `${ram}%` }}
                  />
                </div>
                <button
                  {...bind('dev:clean', cleanRam)}
                  disabled={cleaning}
                  className={`focusable mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all duration-200 ${
                    cleaning ? 'bg-amber-500/20 text-amber-300' : 'bg-mint-500/20 text-mint-400'
                  }`}
                >
                  {cleaning ? (
                    <><RefreshCw className="h-4 w-4 animate-spin" /> {t('cleaning')}</>
                  ) : (
                    <><Trash2 className="h-4 w-4" /> {t('cleanRam')}</>
                  )}
                </button>
                <p className="mt-2 text-center text-xs text-frost-400">{t('ramCleaned')}: 2.1 GB</p>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-5">
                <p className="mb-1 text-sm font-bold text-frost-100">Nebula OS</p>
                <p className="mb-4 text-xs text-frost-400">Version 4.1.8 آ· {t('upToDate')}</p>
                <button
                  {...bind('dev:update', () => {
                    if (updState === 'idle') {
                      setUpdState('checking');
                      setTimeout(() => setUpdState('found'), 1400);
                    } else if (updState === 'found') {
                      setUpdState('downloading');
                      setTimeout(() => setUpdState('installed'), 2200);
                    }
                  })}
                  className={`focusable flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-all duration-200 ${
                    updState === 'installed'
                      ? 'bg-mint-500/20 text-mint-400'
                      : 'bg-accent-500/20 text-accent-300'
                  }`}
                >
                  {updState === 'idle' && <><Download className="h-4 w-4" /> {t('checkUpdate')}</>}
                  {updState === 'checking' && <><RefreshCw className="h-4 w-4 animate-spin" /> {t('checking')}</>}
                  {updState === 'found' && <><Download className="h-4 w-4" /> {t('updateFound')}</>}
                  {updState === 'downloading' && <><RefreshCw className="h-4 w-4 animate-spin" /> {t('downloading')}</>}
                  {updState === 'installed' && <><CheckCircle2 className="h-4 w-4" /> {t('installed2')}</>}
                </button>
              </div>
            </div>
          )}

          {/* ===== security ===== */}
          {view === 'security' && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.04] p-5 text-center">
                <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${pin ? 'bg-mint-500/15' : 'bg-white/[0.06]'}`}>
                  {pin ? <Lock className="h-8 w-8 text-mint-400" /> : <LockOpen className="h-8 w-8 text-frost-300" />}
                </div>
                <p className="text-sm font-bold text-frost-100">{t('pinTitle')}</p>
                <p className="mx-auto mt-1 max-w-[26ch] text-xs leading-relaxed text-frost-400">{t('pinDesc')}</p>
                <div className="mt-4 flex justify-center gap-3">
                  <button
                    {...bind('sec:setup', onRequestPinSetup)}
                    className="focusable rounded-xl bg-accent-500/20 px-6 py-3 text-sm font-bold text-accent-300"
                  >
                    {pin ? t('removePin') : t('pinTitle').split(' ')[0] + ' PIN'}
                  </button>
                </div>
                {pin && <p className="mt-3 text-xs font-semibold text-mint-400">âœ“ {t('pinSet')}</p>}
              </div>
            </div>
          )}
        </div>

        {/* footer hint */}
        <div className="border-t border-white/10 px-6 py-3.5 text-center text-[11px] text-frost-400/80">
          {t('remoteHint')}
        </div>
      </aside>
    </div>
  );
}


