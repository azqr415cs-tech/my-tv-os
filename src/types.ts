export type Overlay = 'apps' | 'settings' | null;
export type SectionId = 'network' | 'bluetooth' | 'display' | 'device' | 'security' | 'language';

export interface AppInfo {
  id: string;
  nameKey: string;
  color: string; // tailwind gradient stops
  icon: string; // lucide icon name key used in AppIcon
  category: 'media' | 'games' | 'tools' | 'music';
  size: string;
}

export interface ChannelInfo {
  id: string;
  number: number;
  name: string;
  category: 'sports' | 'news' | 'movies' | 'kids' | 'docs' | 'music';
  program: string;
  viewers: string;
  image: string;
}

export interface NetworkInfo {
  id: string;
  ssid: string;
  strength: number; // 1-3
  secured: boolean;
}

export interface BtDeviceInfo {
  id: string;
  name: string;
  type: 'remote' | 'headphones' | 'gamepad' | 'speaker';
  paired: boolean;
  connected: boolean;
}

export interface NotifInfo {
  id: string;
  app: string;
  title: string;
  body: string;
  time: string;
}
