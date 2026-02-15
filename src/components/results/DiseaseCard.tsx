'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Card from '@/components/ui/Card';
import SeverityBadge from './SeverityBadge';
import ConfidenceMeter from './ConfidenceMeter';
import RemedyList from './RemedyList';
import { getDisplayName, getCropName } from '@/lib/classNames';
import { getRemedyInfo, getRemediesForRegion } from '@/lib/remedies';
import type { Prediction, Region } from '@/types';

interface DiseaseCardProps {
  prediction: Prediction;
  region: Region;
  expanded?: boolean;
  rank: number;
}

export default function DiseaseCard({
  prediction,
  region,
  expanded: initialExpanded = false,
  rank,
}: DiseaseCardProps) {
  const [expanded, setExpanded] = useState(initialExpanded);
  const info = getRemedyInfo(prediction.className);
  const displayName = getDisplayName(prediction.className);
  const cropName = getCropName(prediction.className);
  const remedies = getRemediesForRegion(prediction.className, region);

  return (
    <Card className={rank === 1 ? 'border-primary/50' : ''}>
      <button
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full flex items-center justify-between text-left"
      >
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs text-zinc-500 font-mono">#{rank}</span>
            <h3 className="text-lg font-bold text-white">{displayName}</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-zinc-400">{cropName}</span>
            {info ? <SeverityBadge severity={info.severity} /> : null}
          </div>
        </div>
        <div className="flex items-center gap-2 ml-3">
          <span className="text-2xl font-bold text-white">
            {Math.round(prediction.confidence * 100)}%
          </span>
          {expanded ? (
            <ChevronUp className="h-5 w-5 text-zinc-400" />
          ) : (
            <ChevronDown className="h-5 w-5 text-zinc-400" />
          )}
        </div>
      </button>

      {expanded ? (
        <div className="mt-4 pt-4 border-t border-zinc-700 space-y-4">
          <div>
            <p className="text-sm text-zinc-400 mb-1">Confidence</p>
            <ConfidenceMeter confidence={prediction.confidence} />
          </div>
          <RemedyList remedies={remedies} region={region} />
        </div>
      ) : null}
    </Card>
  );
}
