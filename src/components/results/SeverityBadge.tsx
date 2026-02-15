'use client';

import type { Severity } from '@/types';

const SEVERITY_CONFIG = new Map<Severity, { bg: string; text: string; label: string; dot?: boolean }>([
  ['Critical', { bg: 'rgba(192,57,43,0.15)', text: '#E74C3C', label: '⚠ CRITICAL', dot: true }],
  ['High', { bg: 'rgba(212,115,26,0.15)', text: '#D4731A', label: 'HIGH' }],
  ['Medium-High', { bg: 'rgba(212,115,26,0.15)', text: '#D4731A', label: 'MEDIUM-HIGH' }],
  ['Medium', { bg: 'rgba(212,160,23,0.15)', text: '#D4A017', label: 'MEDIUM' }],
  ['Low', { bg: 'rgba(74,144,217,0.15)', text: '#4A90D9', label: 'LOW' }],
  ['N/A', { bg: 'rgba(92,184,94,0.15)', text: '#5CB85E', label: 'HEALTHY' }],
]);

interface SeverityBadgeProps {
  severity: Severity;
  animate?: boolean;
}

export default function SeverityBadge({ severity, animate = false }: SeverityBadgeProps) {
  const config = SEVERITY_CONFIG.get(severity) ?? SEVERITY_CONFIG.get('Medium')!;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase ${animate ? 'animate-badge-pop' : ''}`}
      style={{ background: config.bg, color: config.text }}
    >
      {config.dot ? (
        <span
          className="w-1.5 h-1.5 rounded-full animate-pulse-dot"
          style={{ background: config.text }}
        />
      ) : null}
      {config.label}
    </span>
  );
}
