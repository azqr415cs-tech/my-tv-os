import {
  Youtube, Clapperboard, Globe, Tv, FolderOpen, Store, Music2, Gamepad2, Image, CloudSun,
  Calculator, StickyNote, Mic,
} from 'lucide-react';

const MAP: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number | string }>> = {
  youtube: Youtube,
  netflix: Clapperboard,
  globe: Globe,
  tv: Tv,
  folder: FolderOpen,
  store: Store,
  music: Music2,
  gamepad: Gamepad2,
  image: Image,
  cloudsun: CloudSun,
  calculator: Calculator,
  sticky: StickyNote,
  mic: Mic,
};

export function AppIcon({ icon, className }: { icon: string; className?: string }) {
  const C = MAP[icon] ?? Globe;
  return <C className={className} strokeWidth={1.8} />;
}
