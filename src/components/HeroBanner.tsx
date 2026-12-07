import { useEffect, useState } from 'react';
import { Play, Info, Sparkles, Radio } from 'lucide-react';
import { useApp } from '@/state/AppContext';

export const IMG = {
  hero: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  desert: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  beach: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  drama: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  stadium: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  stadium2: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  stadium3: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  hippo: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  bears: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  deer: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  concert: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  concert2: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
  concert3: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJnIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzBmMTcyYSIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjMWUzYThhIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGM0YTZlIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjEyMDAiIGhlaWdodD0iNjAwIiBmaWxsPSJ1cmwoI2cpIi8+PGNpcmNsZSBjeD0iOTUwIiBjeT0iMTUwIiByPSIyMjAiIGZpbGw9IiMzOGJkZjgiIGZpbGwtb3BhY2l0eT0iMC4yMiIvPjxwYXRoIGQ9Ik0wLDQ1MCBRMzAwLDMyMCA2MDAsNDIwIFQxMjAwLDM4MCBMMTIwMCw2MDAgTDAsNjAwIFoiIGZpbGw9IiMwMjA2MTciIGZpbGwtb3BhY2l0eT0iMC44Ii8+PC9zdmc+',
};

interface Props {
  bind: (id: string, onClick?: () => void) => Record<string, unknown>;
  onLaunchApp: (id: string) => void;
}

const SLIDES = [
  {
    img: IMG.hero,
    titleKey: 'heroTitle' as const,
    badge: ['heroBadge' as const],
  },
];

export function HeroBanner({ bind, onLaunchApp }: Props) {
  const { t } = useApp();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setReady(true), 80);
    return () => clearTimeout(id);
  }, []);

  return (
    <section
      className="relative mx-10 mt-5 h-[46vh] min-h-[340px] overflow-hidden rounded-3xl border border-white/10 shadow-glass"
      data-nav-disabled="false"
    >
      <img
        src={IMG.hero}
        alt=""
        className="absolute inset-0 h-full w-full scale-105 object-cover"
        draggable={false}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/95 via-ink-950/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-ink-950/30" />

      <div className={`relative z-10 flex h-full flex-col justify-end p-12 transition-all duration-700 ${ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
        <div className="mb-4 flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full border border-accent-400/40 bg-accent-500/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-accent-300">
            <Sparkles className="h-3.5 w-3.5" />
            {t('heroBadge')}
          </span>
          <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-semibold text-frost-200">4K HDR آ· Dolby Atmos</span>
        </div>

        <h1 className="mb-3 max-w-2xl text-6xl font-extrabold leading-[1.05] tracking-tight text-white drop-shadow-2xl">
          {t('heroTitle')}
        </h1>
        <p className="mb-7 max-w-xl text-base font-normal leading-relaxed text-frost-200">
          {t('heroDesc')}
        </p>

        <div className="flex items-center gap-4">
          <button
            {...bind('hero-launch', () => onLaunchApp('hero'))}
            className="focusable flex items-center gap-2.5 rounded-2xl bg-accent-500 px-9 py-4 text-lg font-bold text-ink-950 transition-all duration-200 hover:bg-accent-400"
          >
            <Play className="h-5.5 w-5.5 fill-current" />
            {t('launch')}
          </button>
          <button
            {...bind('hero-info', () => onLaunchApp('info'))}
            className="focusable flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 px-8 py-4 text-lg font-semibold text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20"
          >
            <Info className="h-5 w-5" />
            {t('watchTrailer')}
          </button>
        </div>
      </div>

      {/* decorative channel badge */}
      <div className="absolute end-8 top-8 flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 backdrop-blur-md">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
        </span>
        <span className="text-xs font-bold uppercase tracking-widest text-white">{t('live')}</span>
        <Radio className="h-3.5 w-3.5 text-frost-300" />
      </div>
    </section>
  );
}
