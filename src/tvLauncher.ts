declare global {
  interface Window {
    TvNative?: {
      openWifi: () => void;
      openBluetooth: () => void;
      openSettings: () => void;
      launchApp: (keyword: string) => boolean;
      getInstalledApps: () => string;
      launchByPackage: (pkg: string) => void;
    };
  }
}

export async function launchRealTvApp(appId: string): Promise<boolean> {
  const native = window.TvNative;
  if (!native) return false;

  const id = appId.toLowerCase();
  if (id.includes('wifi') || id.includes('network')) {
    native.openWifi();
    return true;
  }
  if (id.includes('bluetooth')) {
    native.openBluetooth();
    return true;
  }
  if (id.includes('settings')) {
    native.openSettings();
    return true;
  }

  const keywords: Record<string, string[]> = {
    youtube: ['youtube', 'smarttube', 'yt'],
    netflix: ['netflix'],
    browser: ['chrome', 'browser', 'opera', 'firefox', 'web'],
    iptv: ['iptv', 'tv', 'live', 'player', 'ott'],
    files: ['file', 'explorer', 'documents', 'media', 'usb'],
    appstore: ['vending', 'store', 'aptoide', 'market'],
    music: ['spotify', 'music', 'audio'],
  };

  const list = keywords[id] || [id];
  for (const kw of list) {
    if (native.launchApp(kw)) return true;
  }
  return false;
}