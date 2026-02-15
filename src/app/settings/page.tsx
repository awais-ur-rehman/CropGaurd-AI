'use client';

import { useState, useEffect } from 'react';
import { Download, Trash2, Info, Moon, Sun, Monitor } from 'lucide-react';
import { REGION_STORAGE_KEY, APP_VERSION } from '@/lib/constants';
import type { Region } from '@/types';

const REGION_OPTIONS: { value: Region; label: string }[] = [
  { value: 'General', label: 'General' },
  { value: 'South Asia', label: 'South Asia' },
  { value: 'Sub-Saharan Africa', label: 'Sub-Saharan Africa' },
  { value: 'Southeast Asia', label: 'Southeast Asia' },
  { value: 'Latin America', label: 'Latin America' },
];

export default function SettingsPage() {
  const [region, setRegion] = useState<Region>('General');
  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('dark');
  const [cacheCleared, setCacheCleared] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(REGION_STORAGE_KEY) as Region | null;
    if (stored) setRegion(stored);
  }, []);

  const handleRegionChange = (value: Region) => {
    setRegion(value);
    localStorage.setItem(REGION_STORAGE_KEY, value);
  };

  const handleClearCache = async () => {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
    }
    setCacheCleared(true);
    setTimeout(() => setCacheCleared(false), 3000);
  };

  return (
    <div className="min-h-screen animate-page-enter pb-nav">
      <div className="px-5 pt-6">
        <h1 className="font-display text-2xl text-soil-50 mb-6">Settings</h1>

        {/* Region */}
        <div className="mb-8 stagger-children">
          <p className="text-xs font-semibold uppercase tracking-wider text-soil-400 mb-3">Region</p>
          <div className="bg-soil-900 rounded-card overflow-hidden border border-soil-700/30">
            {REGION_OPTIONS.map((opt, i) => (
              <button
                key={opt.value}
                onClick={() => handleRegionChange(opt.value)}
                className={`w-full flex items-center justify-between px-4 py-3.5 text-left text-base min-h-touch transition-colors ${region === opt.value ? 'text-leaf-400 bg-leaf-500/5' : 'text-soil-200 hover:bg-soil-800/50'
                  }`}
                style={{ borderBottom: i < REGION_OPTIONS.length - 1 ? '1px solid rgba(68,57,46,0.3)' : 'none' }}
              >
                <span>{opt.label}</span>
                {region === opt.value ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-leaf-400 shadow-[0_0_8px_rgba(92,184,94,0.5)]" />
                ) : null}
              </button>
            ))}
          </div>
        </div>

        {/* Appearance */}
        <div className="mb-8 stagger-children" style={{ animationDelay: '100ms' }}>
          <p className="text-xs font-semibold uppercase tracking-wider text-soil-400 mb-3">Appearance</p>
          <div className="bg-soil-900 rounded-card p-1 border border-soil-700/30 flex text-soil-400">
            {/* Segmented Control */}
            {[
              { value: 'dark', label: 'Dark', icon: Moon },
              { value: 'light', label: 'Light', icon: Sun },
              { value: 'system', label: 'Auto', icon: Monitor },
            ].map((opt) => {
              const Icon = opt.icon;
              const isActive = theme === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => setTheme(opt.value as 'dark' | 'light' | 'system')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-[12px] text-sm font-medium transition-all ${isActive
                    ? 'bg-soil-800 text-soil-50 shadow-sm'
                    : 'hover:text-soil-200'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  {opt.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Storage */}
        <div className="mb-8 stagger-children" style={{ animationDelay: '200ms' }}>
          <p className="text-xs font-semibold uppercase tracking-wider text-soil-400 mb-3">Storage & System</p>
          <div className="space-y-3">
            <button
              onClick={handleClearCache}
              disabled={cacheCleared}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-card text-left text-base min-h-touch transition-colors border border-transparent ${cacheCleared
                ? 'bg-leaf-600/15 text-leaf-400 border-leaf-600/20'
                : 'bg-soil-900 text-soil-200 active:bg-soil-800 border-soil-700/30'
                }`}
            >
              <Trash2 className="h-5 w-5 flex-shrink-0" strokeWidth={1.75} />
              {cacheCleared ? 'Cache Cleared' : 'Clear Cache'}
            </button>

            <button
              onClick={() => window.dispatchEvent(new Event('show-install-prompt'))}
              className="w-full flex items-center gap-3 px-4 py-3.5 bg-soil-900 rounded-card text-left text-base text-soil-200 min-h-touch active:bg-soil-800 transition-colors border border-soil-700/30"
            >
              <Download className="h-5 w-5 flex-shrink-0" strokeWidth={1.75} />
              Install App
            </button>
          </div>
        </div>

        {/* About */}
        <div className="mb-8 stagger-children" style={{ animationDelay: '300ms' }}>
          <p className="text-xs font-semibold uppercase tracking-wider text-soil-400 mb-3">About</p>
          <div className="bg-soil-900 rounded-card p-4 space-y-3 border border-soil-700/30">
            <div className="flex items-center gap-2 mb-3">
              <Info className="h-4 w-4 text-soil-400" strokeWidth={1.75} />
              <span className="text-xs text-soil-400 uppercase tracking-wider font-semibold">Model Info</span>
            </div>
            {[
              ['Version', APP_VERSION],
              ['Model', 'EfficientNet-B0'],
              ['Accuracy', '98.79%'],
              ['Classes', '16'],
              ['Input Size', '224×224 RGB'],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between text-sm" style={{ borderBottom: '1px solid rgba(68,57,46,0.2)', paddingBottom: '0.75rem' }}>
                <span className="text-soil-400">{label}</span>
                <span className="font-mono text-soil-100">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
