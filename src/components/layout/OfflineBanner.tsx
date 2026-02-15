'use client';

import { WifiOff } from 'lucide-react';
import { useOffline } from '@/hooks/useOffline';

export default function OfflineBanner() {
  const isOffline = useOffline();

  if (!isOffline) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-8 flex items-center justify-center gap-2 text-xs font-medium animate-slide-down"
         style={{ background: 'var(--amber-warn)', color: 'var(--soil-950)' }}>
      <WifiOff className="h-3.5 w-3.5" strokeWidth={1.75} />
      <span>You&apos;re offline — all features still work</span>
    </div>
  );
}
