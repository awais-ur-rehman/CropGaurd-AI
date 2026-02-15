'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Camera, Leaf, Globe, WifiOff, Settings, ChevronRight } from 'lucide-react';
import InstallPrompt from '@/components/pwa/InstallPrompt';
import { getRecentScans, getAllScans } from '@/lib/db';
import type { ScanHistoryEntry } from '@/types';

/* Leaf vein SVG for the scan CTA card background */
const LeafVeinSVG = () => (
  <svg className="absolute inset-0 w-full h-full opacity-[0.05]" viewBox="0 0 200 160" fill="none">
    <path d="M100 10 C100 10, 40 80, 100 150 C160 80, 100 10, 100 10Z" stroke="currentColor" strokeWidth="0.5" />
    <path d="M100 30 L60 80" stroke="currentColor" strokeWidth="0.3" />
    <path d="M100 30 L140 80" stroke="currentColor" strokeWidth="0.3" />
    <path d="M100 60 L50 110" stroke="currentColor" strokeWidth="0.3" />
    <path d="M100 60 L150 110" stroke="currentColor" strokeWidth="0.3" />
    <path d="M100 10 L100 150" stroke="currentColor" strokeWidth="0.4" />
  </svg>
);

/* Empty state SVG leaf illustration */
const EmptyLeafSVG = () => (
  <svg className="w-20 h-20 text-soil-700 mx-auto mb-3" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M40 8 C40 8, 12 35, 40 72 C68 35, 40 8, 40 8Z" />
    <path d="M40 20 L40 65" />
    <path d="M40 30 L25 45" />
    <path d="M40 30 L55 45" />
    <path d="M40 45 L28 58" />
    <path d="M40 45 L52 58" />
  </svg>
);

/* Severity dot */
function SeverityDot({ severity }: { severity: string }) {
  const color =
    severity === 'Critical' ? 'bg-blight-red' :
    severity === 'High' ? 'bg-rust-orange' :
    severity === 'Medium-High' ? 'bg-rust-orange' :
    severity === 'Medium' ? 'bg-amber-warn' :
    'bg-leaf-400';
  return <span className={`w-2 h-2 rounded-full ${color} flex-shrink-0`} />;
}

export default function HomePage() {
  const [recentScans, setRecentScans] = useState<ScanHistoryEntry[]>([]);
  const [totalScans, setTotalScans] = useState(0);

  useEffect(() => {
    getRecentScans(6).then(setRecentScans).catch(() => {});
    getAllScans().then((all) => setTotalScans(all.length)).catch(() => {});
  }, []);

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen animate-page-enter">
      <div className="px-5 stagger-children">
        {/* Header */}
        <div className="flex items-center justify-between pt-6 pb-2">
          <div>
            <h1 className="font-display text-2xl text-soil-50 tracking-tight">CropGuard</h1>
            <p className="text-sm text-soil-400 mt-0.5">{today}</p>
          </div>
          <Link
            href="/settings"
            className="w-touch h-touch flex items-center justify-center rounded-full text-soil-400 hover:text-soil-200 transition-colors"
          >
            <Settings className="h-5 w-5" strokeWidth={1.75} />
          </Link>
        </div>

        {/* Quick Scan CTA */}
        <Link href="/scan" className="block mt-6">
          <div className="relative overflow-hidden rounded-card h-40 flex flex-col items-center justify-center press-scale"
               style={{ background: 'linear-gradient(135deg, rgba(45,106,46,0.1) 0%, transparent 100%)' }}>
            <div className="absolute inset-0 border border-soil-700/30 rounded-card" />
            <LeafVeinSVG />
            <div className="relative z-10 flex flex-col items-center">
              <Camera className="h-12 w-12 text-soil-200 mb-3" strokeWidth={1.75} />
              <h2 className="font-display text-xl text-soil-50">Scan a Leaf</h2>
              <p className="text-sm text-soil-400 mt-1">Point your camera at any affected leaf</p>
            </div>
          </div>
        </Link>

        {/* Scan Count */}
        {totalScans > 0 ? (
          <p className="text-sm text-soil-400 mt-4 text-center">
            <span className="font-mono font-semibold text-soil-200">{totalScans}</span> {totalScans === 1 ? 'leaf' : 'leaves'} analyzed
          </p>
        ) : null}

        {/* Recent Scans */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-lg text-soil-50">Recent Scans</h2>
            {recentScans.length > 0 ? (
              <Link href="/history" className="text-sm text-leaf-400 flex items-center gap-1">
                View all <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            ) : null}
          </div>

          {recentScans.length === 0 ? (
            <div className="py-10 text-center">
              <EmptyLeafSVG />
              <p className="text-soil-400 text-sm">No scans yet</p>
              <p className="text-soil-600 text-xs mt-1">Your scan results will appear here</p>
            </div>
          ) : (
            <div className="flex gap-3 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2 -mx-5 px-5">
              {recentScans.map((scan) => (
                <div
                  key={scan.id}
                  className="flex-shrink-0 w-[140px] snap-start bg-soil-900 rounded-card border border-soil-700/50 overflow-hidden press-scale"
                >
                  <div className="h-[100px] overflow-hidden rounded-t-[12px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={scan.imageData}
                      alt={scan.disease}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-2.5">
                    <div className="flex items-center gap-1.5">
                      <SeverityDot severity={scan.severity} />
                      <p className="text-sm font-medium text-soil-100 truncate">{scan.disease}</p>
                    </div>
                    <p className="text-xs text-soil-400 mt-0.5">
                      {new Date(scan.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mt-8 mb-6">
          <div className="bg-soil-900 rounded-card p-3 text-center">
            <Leaf className="h-5 w-5 text-leaf-400 mx-auto mb-1.5" strokeWidth={1.75} />
            <p className="font-mono font-semibold text-lg text-soil-50">16</p>
            <p className="text-xs text-soil-400 mt-0.5">Diseases</p>
          </div>
          <div className="bg-soil-900 rounded-card p-3 text-center">
            <Globe className="h-5 w-5 text-leaf-400 mx-auto mb-1.5" strokeWidth={1.75} />
            <p className="font-mono font-semibold text-lg text-soil-50">5</p>
            <p className="text-xs text-soil-400 mt-0.5">Regions</p>
          </div>
          <div className="bg-soil-900 rounded-card p-3 text-center">
            <WifiOff className="h-5 w-5 text-leaf-400 mx-auto mb-1.5" strokeWidth={1.75} />
            <p className="font-mono font-semibold text-sm text-soil-50">Offline</p>
            <p className="text-xs text-soil-400 mt-0.5">Ready</p>
          </div>
        </div>
      </div>

      <InstallPrompt />
    </div>
  );
}
