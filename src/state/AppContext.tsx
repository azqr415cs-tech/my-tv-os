import { createContext, useContext, useEffect, useState } from 'react';
import { makeT, type Lang, type StringKey } from '@/i18n/strings';

interface AppCtx {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  t: (k: StringKey) => string;
  toggleLang: () => void;
  // device state shared across panels
  wifiOn: boolean;
  setWifiOn: (v: boolean) => void;
  btOn: boolean;
  setBtOn: (v: boolean) => void;
  brightness: number;
  setBrightness: (v: number) => void;
  volume: number;
  setVolume: (v: number) => void;
  muted: boolean;
  setMuted: (v: boolean) => void;
  picture: string;
  setPicture: (v: string) => void;
  pin: string | null;
  setPin: (v: string | null) => void;
  currentSsid: string | null;
  setCurrentSsid: (v: string | null) => void;
  connectedBt: string[];
  setConnectedBt: (v: string[]) => void;
  pairedBt: string[];
  setPairedBt: (v: string[]) => void;
}

const Ctx = createContext<AppCtx | null>(null);

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp outside provider');
  return v;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  const [wifiOn, setWifiOn] = useState(true);
  const [btOn, setBtOn] = useState(true);
  const [brightness, setBrightness] = useState(72);
  const [volume, setVolume] = useState(38);
  const [muted, setMuted] = useState(false);
  const [picture, setPicture] = useState('standard');
  const [pin, setPin] = useState<string | null>(null);
  const [currentSsid, setCurrentSsid] = useState<string | null>('Nebula-Home-5G');
  const [connectedBt, setConnectedBt] = useState<string[]>(['b1']);
  const [pairedBt, setPairedBt] = useState<string[]>(['b1', 'b2']);

  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [dir, lang]);

  const value: AppCtx = {
    lang,
    dir,
    t: makeT(lang),
    toggleLang: () => setLang((l) => (l === 'en' ? 'ar' : 'en')),
    wifiOn,
    setWifiOn,
    btOn,
    setBtOn,
    brightness,
    setBrightness,
    volume,
    setVolume,
    muted,
    setMuted,
    picture,
    setPicture,
    pin,
    setPin,
    currentSsid,
    setCurrentSsid,
    connectedBt,
    setConnectedBt,
    pairedBt,
    setPairedBt,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
