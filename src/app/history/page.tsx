'use client';

import { useState } from 'react';
import { Trash2, Leaf } from 'lucide-react';
import SeverityBadge from '@/components/results/SeverityBadge';
import { useScanHistory } from '@/hooks/useScanHistory';

export default function HistoryPage() {
  const { scans, loading, removeScan, clearAll } = useScanHistory();
  const [confirmClear, setConfirmClear] = useState(false);

  const handleClearAll = async () => {
    if (!confirmClear) {
      setConfirmClear(true);
      // Reset confirmation after 3 seconds if not clicked
      setTimeout(() => setConfirmClear(false), 3000);
      return;
    }
    await clearAll();
    setConfirmClear(false);
  };

  return (
    <div className="min-h-screen animate-page-enter pb-nav">
      <div className="px-5 pt-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-2xl text-soil-50">Scan History</h1>
          {scans.length > 0 ? (
            <button
              onClick={handleClearAll}
              className={`text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full border transition-all ${
                confirmClear 
                  ? 'bg-blight-red-soft text-soil-50 border-blight-red-soft' 
                  : 'text-blight-red-soft border-blight-red-soft/30 hover:bg-blight-red-soft/10'
              }`}
            >
              {confirmClear ? 'Tap to Confirm' : 'Clear All'}
            </button>
          ) : null}
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <svg className="w-10 h-10 text-leaf-400 animate-breathe" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 4 C20 4, 6 16, 6 26 C6 33, 12 38, 20 38 C28 38, 34 33, 34 26 C34 16, 20 4, 20 4Z" />
              <path d="M20 10 L20 34" />
            </svg>
          </div>
        ) : scans.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-24 h-24 rounded-full bg-soil-900/50 flex items-center justify-center mb-4">
              <Leaf className="w-10 h-10 text-soil-700" strokeWidth={1} />
            </div>
            <p className="font-display text-lg text-soil-200 mb-1">No scans yet</p>
            <p className="text-soil-400 text-sm">Your scan history will appear here</p>
          </div>
        ) : (
          <div className="space-y-3 stagger-children">
            {scans.map((scan) => (
              <div
                key={scan.id}
                className="flex items-center gap-3 bg-soil-900 border border-soil-700/50 rounded-card p-3 press-scale relative overflow-hidden group"
              >
                {/* Thumbnail */}
                <div className="w-16 h-16 rounded-[10px] overflow-hidden flex-shrink-0 relative bg-soil-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={scan.imageData}
                    alt={scan.disease}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[10px]"></div>
                </div>
                
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-display text-lg leading-tight text-soil-100 truncate mb-1">{scan.disease}</p>
                  <p className="text-xs font-medium text-soil-400 uppercase tracking-wide">
                    {scan.crop} &middot;{' '}
                    {new Date(scan.timestamp).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </div>
                
                {/* Right: confidence + severity dot */}
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <SeverityBadge severity={scan.severity} />
                  <span className="font-mono text-xs text-soil-400">
                    {Math.round(scan.confidence * 100)}%
                  </span>
                </div>
                
                {/* Delete button (absolute positioned for better touch target/layout) */}
                 {/* Note: In a real swipe-to-delete impl, this would be hidden behind. 
                     For now, we'll keep a small icon button if needed, 
                     OR we can rely on "Clear All" for bulk actions and adding a specific delete action here might clutter the card.
                     The design says "Swipe left to reveal delete". 
                     I will add a visible Trash button for accessibility since I'm not implementing swipe gestures yet.
                  */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (scan.id) removeScan(scan.id);
                  }}
                  className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-soil-900 via-soil-900 to-transparent flex items-center justify-end pr-3 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                  aria-label="Delete scan"
                >
                  <Trash2 className="h-4 w-4 text-soil-600 hover:text-blight-red-soft" strokeWidth={1.75} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
