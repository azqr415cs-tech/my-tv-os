import type { AppInfo, BtDeviceInfo, ChannelInfo, NetworkInfo, NotifInfo } from '@/types';

export const APPS: AppInfo[] = [
  { id: 'youtube', nameKey: 'yt', color: 'from-red-600 to-rose-500', icon: 'youtube', category: 'media', size: '68 MB' },
  { id: 'netflix', nameKey: 'nf', color: 'from-red-800 to-red-600', icon: 'netflix', category: 'media', size: '54 MB' },
  { id: 'browser', nameKey: 'br', color: 'from-sky-600 to-blue-500', icon: 'globe', category: 'tools', size: '112 MB' },
  { id: 'iptv', nameKey: 'iptv', color: 'from-teal-600 to-emerald-500', icon: 'tv', category: 'media', size: '31 MB' },
  { id: 'files', nameKey: 'fm', color: 'from-amber-600 to-orange-500', icon: 'folder', category: 'tools', size: '19 MB' },
  { id: 'appstore', nameKey: 'as', color: 'from-indigo-600 to-sky-500', icon: 'store', category: 'tools', size: '44 MB' },
  { id: 'music', nameKey: 'mu', color: 'from-fuchsia-600 to-pink-500', icon: 'music', category: 'music', size: '86 MB' },
  { id: 'games', nameKey: 'gm', color: 'from-violet-700 to-purple-500', icon: 'gamepad', category: 'games', size: '1.2 GB' },
  { id: 'photos', nameKey: 'ph', color: 'from-cyan-600 to-teal-500', icon: 'image', category: 'media', size: '37 MB' },
  { id: 'weather', nameKey: 'weatherApp', color: 'from-sky-500 to-cyan-400', icon: 'cloudsun', category: 'tools', size: '12 MB' },
  { id: 'calc', nameKey: 'calc', color: 'from-slate-600 to-slate-400', icon: 'calculator', category: 'tools', size: '6 MB' },
  { id: 'notes', nameKey: 'notes', color: 'from-yellow-600 to-amber-400', icon: 'sticky', category: 'tools', size: '9 MB' },
  { id: 'podcast', nameKey: 'podcast', color: 'from-orange-600 to-amber-500', icon: 'mic', category: 'music', size: '28 MB' },
];

export const FAVORITE_IDS = ['youtube', 'netflix', 'browser', 'iptv', 'files', 'appstore'];

const IMG = {
  hero: 'https://images.pexels.com/photos/7920365/pexels-photo-7920365.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  desert: 'https://images.pexels.com/photos/35440409/pexels-photo-35440409.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  beach: 'https://images.pexels.com/photos/6151864/pexels-photo-6151864.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  drama: 'https://images.pexels.com/photos/19102535/pexels-photo-19102535.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  stadium: 'https://images.pexels.com/photos/30651230/pexels-photo-30651230.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  stadium2: 'https://images.pexels.com/photos/14460275/pexels-photo-14460275.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  stadium3: 'https://images.pexels.com/photos/38698654/pexels-photo-38698654.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  hippo: 'https://images.pexels.com/photos/14483282/pexels-photo-14483282.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  bears: 'https://images.pexels.com/photos/17591269/pexels-photo-17591269.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  deer: 'https://images.pexels.com/photos/19385610/pexels-photo-19385610.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  concert: 'https://images.pexels.com/photos/8186275/pexels-photo-8186275.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  concert2: 'https://images.pexels.com/photos/4218027/pexels-photo-4218027.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  concert3: 'https://images.pexels.com/photos/13230484/pexels-photo-13230484.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

export const CHANNELS: ChannelInfo[] = [
  { id: 'ch1', number: 101, name: 'Nebula Sports 4K', category: 'sports', program: 'Champions League: Final Match', viewers: '24.6K', image: IMG.stadium },
  { id: 'ch2', number: 102, name: 'Wild Earth', category: 'docs', program: 'Kingdom of the Bears', viewers: '8.1K', image: IMG.bears },
  { id: 'ch3', number: 103, name: 'CineMax Premieres', category: 'movies', program: 'Horizon: Director\u2019s Cut', viewers: '12.3K', image: IMG.desert },
  { id: 'ch4', number: 104, name: 'Arena Live', category: 'sports', program: 'Saturday Night Football', viewers: '31.9K', image: IMG.stadium2 },
  { id: 'ch5', number: 105, name: 'Melody One', category: 'music', program: 'Live Concert Sessions', viewers: '5.7K', image: IMG.concert },
  { id: 'ch6', number: 106, name: 'Nature HD', category: 'docs', program: 'Savanna Kingdom', viewers: '6.4K', image: IMG.deer },
  { id: 'ch7', number: 107, name: 'Drama Plus', category: 'movies', program: 'Stage Play of the Year', viewers: '9.2K', image: IMG.drama },
  { id: 'ch8', number: 108, name: 'Kickoff Zone', category: 'sports', program: 'Post-Match Analysis', viewers: '14.8K', image: IMG.stadium3 },
  { id: 'ch9', number: 109, name: 'Safari World', category: 'docs', program: 'River Giants', viewers: '4.3K', image: IMG.hippo },
  { id: 'ch10', number: 110, name: 'Festival Stage', category: 'music', program: 'Open Air Fest 2026', viewers: '11.5K', image: IMG.concert2 },
  { id: 'ch11', number: 111, name: 'Night Sessions', category: 'music', program: 'DJ Sets After Dark', viewers: '3.9K', image: IMG.concert3 },
  { id: 'ch12', number: 112, name: 'Wanderlust', category: 'docs', program: 'Shores of the World', viewers: '7.6K', image: IMG.beach },
];

export const NETWORKS: NetworkInfo[] = [
  { id: 'n1', ssid: 'Nebula-Home-5G', strength: 3, secured: true },
  { id: 'n2', ssid: 'Starlink-2A7F', strength: 3, secured: true },
  { id: 'n3', ssid: 'CoffeeHouse_Guest', strength: 2, secured: false },
  { id: 'n4', ssid: 'TP-LINK_A93C', strength: 2, secured: true },
  { id: 'n5', ssid: 'Neighbour_2.4G', strength: 1, secured: true },
];

export const BT_DEVICES: BtDeviceInfo[] = [
  { id: 'b1', name: 'Nebula Voice Remote', type: 'remote', paired: true, connected: true },
  { id: 'b2', name: 'SoundCore Pods', type: 'headphones', paired: true, connected: false },
  { id: 'b3', name: 'PS5 DualSense', type: 'gamepad', paired: false, connected: false },
  { id: 'b4', name: 'Party Speaker Mini', type: 'speaker', paired: false, connected: false },
];

export const NOTIFICATIONS: NotifInfo[] = [
  { id: 'nt1', app: 'Netflix', title: 'New season available', body: 'The Desert Crown S2 just landed \u2014 continue watching.', time: '2m' },
  { id: 'nt2', app: 'System', title: 'Update ready', body: 'Nebula OS 4.2 is downloaded and ready to install.', time: '26m' },
  { id: 'nt3', app: 'App Store', title: 'Game Center updated', body: 'Performance improvements and 3 new titles.', time: '2h' },
];
