import { AppLauncher } from '@capacitor/app-launcher';

const TV_PACKAGES: Record<string, string[]> = {
  youtube: ['com.google.android.youtube.tv', 'com.google.android.youtube', 'com.liskovsoft.smarttubetv.beta'],
  netflix: ['com.netflix.ninja', 'com.netflix.mediaclient'],
  browser: ['com.android.chrome', 'com.opera.browser', 'com.seraphic.openinet.pre', 'com.android.browser'],
  iptv: ['com.nst.iptvsmarterstvbox', 'ar.tvplayer.tv', 'com.ottnavigator.app'],
  files: ['com.android.documentsui', 'com.estrongs.android.pop', 'com.cxinventor.file.explorer'],
  appstore: ['com.android.vending', 'cm.aptoidetv.pt'],
  settings: ['com.android.tv.settings', 'com.android.settings'],
  music: ['com.spotify.tv.android', 'com.spotify.music'],
};

export async function launchRealTvApp(appId: string): Promise<boolean> {
  const candidates = TV_PACKAGES[appId] || [appId];
  for (const pkg of candidates) {
    try {
      const check = await AppLauncher.canOpenUrl({ url: pkg });
      if (check.value) {
        await AppLauncher.openUrl({ url: pkg });
        return true;
      }
    } catch {}
  }
  return false;
}