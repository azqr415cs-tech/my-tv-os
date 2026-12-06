import { useEffect, useState } from 'react';

export function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export function fmtTime(now: Date, lang: string) {
  return now.toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-US', {
    hour: '2-digit', minute: '2-digit', hour12: lang !== 'ar',
  });
}

export function fmtDate(now: Date, lang: string) {
  return now.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
    weekday: 'long', day: 'numeric', month: 'long',
  });
}
