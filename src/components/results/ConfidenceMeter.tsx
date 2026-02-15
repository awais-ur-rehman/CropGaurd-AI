'use client';

import { useState, useEffect, useRef } from 'react';

interface ConfidenceMeterProps {
  confidence: number;
  className?: string;
}

export default function ConfidenceMeter({ confidence, className = '' }: ConfidenceMeterProps) {
  const percentage = Math.round(confidence * 1000) / 10; // e.g. 94.2
  const [displayValue, setDisplayValue] = useState(0);
  const rafRef = useRef<number>(0);

  // Count-up animation
  useEffect(() => {
    const duration = 600;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * percentage * 10) / 10);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [percentage]);

  const barColor =
    percentage >= 90 ? 'var(--leaf-400)' :
    percentage >= 70 ? 'var(--amber-warn)' :
    'var(--blight-red-soft)';

  return (
    <div className={className}>
      <p className="font-mono font-bold text-4xl text-soil-50 leading-none tracking-tight">
        {displayValue.toFixed(1)}%
      </p>
      <div className="h-[3px] bg-soil-800 rounded-full mt-3 overflow-hidden">
        <div
          className="h-full rounded-full animate-bar"
          style={{ width: `${percentage}%`, background: barColor }}
        />
      </div>
      <p className="text-xs text-soil-400 uppercase tracking-widest mt-2">Confidence</p>
    </div>
  );
}
