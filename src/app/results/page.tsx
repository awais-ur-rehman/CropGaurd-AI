'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, Bookmark, AlertTriangle, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import ConfidenceMeter from '@/components/results/ConfidenceMeter';
import SeverityBadge from '@/components/results/SeverityBadge';
import RemedyList from '@/components/results/RemedyList';
import { getRemedyInfo, getRemediesForRegion } from '@/lib/remedies';
import { getDisplayName, getCropName } from '@/lib/classNames';
import { saveScan } from '@/lib/db';
import { REGION_STORAGE_KEY } from '@/lib/constants';
import type { Region, ScanResult } from '@/types';

const REGIONS: { value: Region; label: string }[] = [
  { value: 'General', label: 'General' },
  { value: 'South Asia', label: 'South Asia' },
  { value: 'Sub-Saharan Africa', label: 'Sub-Saharan Africa' },
  { value: 'Southeast Asia', label: 'Southeast Asia' },
  { value: 'Latin America', label: 'Latin America' },
];

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<ScanResult | null>(null);
  const [region, setRegion] = useState<Region>(() => {
    if (typeof window === 'undefined') return 'General';
    return (localStorage.getItem(REGION_STORAGE_KEY) as Region) ?? 'General';
  });
  const [saved, setSaved] = useState(false);
  const [showRegionSheet, setShowRegionSheet] = useState(false);
  const [showAlternatives, setShowAlternatives] = useState(false);

  useEffect(() => {
    const data = sessionStorage.getItem('cropguard-scan-result');
    if (data) {
      setResult(JSON.parse(data));
    } else {
      router.replace('/scan');
    }
  }, [router]);

  const handleRegionChange = (value: Region) => {
    setRegion(value);
    localStorage.setItem(REGION_STORAGE_KEY, value);
    setShowRegionSheet(false);
  };

  const handleSave = async () => {
    if (!result || result.predictions.length === 0) return;
    const primary = result.predictions[0];
    const info = getRemedyInfo(primary.className);
    await saveScan({
      imageData: result.imageData,
      predictions: result.predictions,
      disease: getDisplayName(primary.className),
      crop: getCropName(primary.className),
      severity: info?.severity ?? 'N/A',
      confidence: primary.confidence,
      region,
      timestamp: result.timestamp,
    });
    setSaved(true);
  };

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-breathe">
          <svg className="w-10 h-10 text-leaf-400" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M20 4 C20 4, 6 16, 6 26 C6 33, 12 38, 20 38 C28 38, 34 33, 34 26 C34 16, 20 4, 20 4Z" />
            <path d="M20 10 L20 34" />
          </svg>
        </div>
      </div>
    );
  }

  const isUnknown = result.predictions.length === 0;
  const primary = result.predictions[0];
  const primaryInfo = primary ? getRemedyInfo(primary.className) : null;
  const primaryRemedies = primary ? getRemediesForRegion(primary.className, region) : [];
  const isCritical = primaryInfo?.severity === 'Critical';

  return (
    <div className="min-h-screen animate-page-enter">
      {isUnknown ? (
        /* Unknown result */
        <div className="px-5 pt-8">
          <div className="flex flex-col items-center text-center py-12">
            <AlertTriangle className="h-12 w-12 text-amber-warn mb-4" strokeWidth={1.75} />
            <h1 className="font-display text-2xl text-soil-50 mb-2">Unable to Identify</h1>
            <p className="text-sm text-soil-400 max-w-xs">
              The image could not be matched to any known crop disease. Please retake the photo ensuring the affected leaf is clearly visible.
            </p>
          </div>
          <button
            onClick={() => router.push('/scan')}
            className="w-full flex items-center justify-center gap-2 h-touch bg-leaf-500 text-soil-50 rounded-md font-medium active:scale-95 transition-transform"
          >
            <Camera className="h-5 w-5" strokeWidth={1.75} />
            Scan Again
          </button>
        </div>
      ) : (
        <>
          {/* Hero section — image with disease name overlay */}
          <div className="relative w-full h-[280px] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={result.imageData}
              alt={`Scanned ${getCropName(primary.className)} leaf`}
              className="w-full h-full object-cover animate-ken-burns"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 40%, var(--soil-950) 100%)' }} />
            {/* Disease name emerging from image */}
            <div className="absolute bottom-0 left-0 right-0 px-5 pb-2">
              <h1 className="font-display text-3xl text-soil-50 leading-tight">
                {getDisplayName(primary.className)}
              </h1>
              <span
                className="inline-block mt-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium"
                style={{ background: 'rgba(45,106,46,0.2)', color: 'var(--leaf-400)' }}
              >
                {getCropName(primary.className)}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="px-5 pt-6 stagger-children">
            {/* Confidence */}
            <ConfidenceMeter confidence={primary.confidence} />

            {/* Severity badge */}
            <div className="mt-5">
              <SeverityBadge severity={primaryInfo?.severity ?? 'N/A'} animate />
            </div>

            {/* Remedies section */}
            <div className="mt-8">
              <h2 className="font-display text-xl text-soil-50">Recommended Remedies</h2>
              {/* Region chip */}
              <button
                onClick={() => setShowRegionSheet(true)}
                className="flex items-center gap-1.5 mt-2 mb-4 px-3 py-1.5 bg-soil-800 rounded-full text-sm text-soil-200 active:scale-95 transition-transform"
              >
                <MapPin className="h-3.5 w-3.5 text-soil-400" strokeWidth={1.75} />
                {region}
                <ChevronDown className="h-3.5 w-3.5 text-soil-400" strokeWidth={1.75} />
              </button>

              <RemedyList remedies={primaryRemedies} region={region} critical={isCritical} />
            </div>

            {/* Alternative predictions */}
            {result.predictions.length > 1 ? (
              <div className="mt-8">
                <button
                  onClick={() => setShowAlternatives((prev) => !prev)}
                  className="flex items-center gap-2 text-sm text-soil-400 font-medium"
                >
                  Other possibilities
                  {showAlternatives ? (
                    <ChevronUp className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <ChevronDown className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </button>
                {showAlternatives ? (
                  <div className="mt-3 space-y-2 animate-slide-up">
                    {result.predictions.slice(1).map((pred) => (
                      <div
                        key={pred.classIndex}
                        className="flex items-center justify-between py-2 border-b border-soil-700/30"
                      >
                        <span className="text-sm text-soil-400">{getDisplayName(pred.className)}</span>
                        <span className="font-mono text-sm text-soil-400">
                          {Math.round(pred.confidence * 100)}%
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Spacer for sticky bar */}
            <div className="h-40" />
          </div>

          {/* Sticky action bar */}
          <div className="fixed bottom-[92px] left-0 right-0 z-40 px-5 pb-3 max-w-app mx-auto">
            <div className="flex gap-3">
              <button
                onClick={handleSave}
                disabled={saved}
                className={`flex-1 flex items-center justify-center gap-2 h-touch rounded-md font-medium active:scale-95 transition-transform ${saved ? 'bg-leaf-600/20 text-leaf-400' : 'bg-soil-800 text-soil-200'
                  }`}
              >
                <Bookmark className="h-5 w-5" strokeWidth={1.75} />
                {saved ? 'Saved' : 'Save Scan'}
              </button>
              <button
                onClick={() => router.push('/scan')}
                className="flex-1 flex items-center justify-center gap-2 h-touch bg-leaf-500 text-soil-50 rounded-md font-medium active:scale-95 transition-transform"
              >
                <Camera className="h-5 w-5" strokeWidth={1.75} />
                Scan Again
              </button>
            </div>
          </div>

          {/* Region bottom sheet */}
          {showRegionSheet ? (
            <div className="fixed inset-0 z-50">
              <div
                className="absolute inset-0 bg-soil-950/60 backdrop-blur-sm"
                onClick={() => setShowRegionSheet(false)}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-soil-900 rounded-t-pill px-5 pt-6 pb-8 animate-slide-up" style={{ paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 2rem)' }}>
                <div className="w-10 h-1 bg-soil-700 rounded-full mx-auto mb-5" />
                <h3 className="font-display text-lg text-soil-50 mb-4">Select Region</h3>
                <div className="space-y-1">
                  {REGIONS.map((r) => (
                    <button
                      key={r.value}
                      onClick={() => handleRegionChange(r.value)}
                      className={`w-full text-left px-4 py-3 rounded-md text-base font-medium transition-colors ${region === r.value
                          ? 'bg-leaf-500/15 text-leaf-400'
                          : 'text-soil-200 active:bg-soil-800'
                        }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
