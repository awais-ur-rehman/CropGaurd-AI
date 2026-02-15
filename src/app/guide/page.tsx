'use client';

import { useState, useMemo } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import SeverityBadge from '@/components/results/SeverityBadge';
import RemedyList from '@/components/results/RemedyList';
import { getAllRemedyEntries } from '@/lib/remedies';
import type { Region, RemedyInfo } from '@/types';

const CROP_FILTERS = ['All', 'Tomato', 'Potato', 'Bell Pepper'] as const;
const REGIONS: Region[] = ['General', 'South Asia', 'Sub-Saharan Africa', 'Southeast Asia', 'Latin America'];

export default function GuidePage() {
  const [filter, setFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const [activeRegionTab, setActiveRegionTab] = useState<Region>('General');

  const entries = useMemo(() => getAllRemedyEntries(), []);

  const filtered = useMemo(() => {
    const queryLower = searchQuery.toLowerCase();
    return entries.filter(([key, info]) => {
      if (key === 'PlantVillage') return false;
      if (info.severity === 'N/A') return false;
      const matchesCrop = filter === 'All' || info.crop === filter;
      const matchesSearch =
        searchQuery.length === 0 ||
        info.disease.toLowerCase().includes(queryLower) ||
        info.crop.toLowerCase().includes(queryLower);
      return matchesCrop && matchesSearch;
    });
  }, [entries, filter, searchQuery]);

  // Group by crop
  const grouped = useMemo(() => {
    const groups = new Map<string, [string, RemedyInfo][]>();
    for (const entry of filtered) {
      const crop = entry[1].crop;
      const existing = groups.get(crop);
      if (existing) {
        existing.push(entry);
      } else {
        groups.set(crop, [entry]);
      }
    }
    return groups;
  }, [filtered]);

  return (
    <div className="min-h-screen animate-page-enter pb-nav">
      <div className="px-5 pt-6">
        <h1 className="font-display text-2xl text-soil-50 mb-5">Disease Guide</h1>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-soil-600" strokeWidth={1.75} />
          <input
            type="text"
            placeholder="Search diseases..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-soil-800 border-none rounded-full pl-10 pr-4 py-3 text-soil-200 placeholder:text-soil-600 focus:outline-none focus:ring-2 focus:ring-leaf-400 min-h-touch"
          />
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide pb-1">
          {CROP_FILTERS.map((crop) => (
            <button
              key={crop}
              onClick={() => setFilter(crop)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors min-h-touch ${filter === crop
                  ? 'bg-leaf-500 text-soil-50'
                  : 'bg-soil-800 text-soil-400'
                }`}
            >
              {crop}
            </button>
          ))}
        </div>

        {/* Disease list grouped by crop */}
        {grouped.size === 0 ? (
          <p className="text-center text-soil-600 py-12">No diseases found</p>
        ) : (
          <div className="space-y-6 stagger-children">
            {Array.from(grouped.entries()).map(([crop, diseases]) => (
              <div key={crop}>
                {/* Group header */}
                <p className="text-xs font-semibold uppercase tracking-wider text-soil-400 mb-2">{crop}</p>
                <div className="space-y-2">
                  {diseases.map(([key, info]) => {
                    const isExpanded = expandedKey === key;
                    return (
                      <div key={key} className="bg-soil-900 rounded-card overflow-hidden">
                        <button
                          onClick={() => setExpandedKey(isExpanded ? null : key)}
                          className="w-full flex items-center justify-between text-left p-4 min-h-touch"
                        >
                          <div>
                            <h3 className="text-base font-semibold text-soil-100">{info.disease}</h3>
                            <div className="mt-1.5">
                              <SeverityBadge severity={info.severity} />
                            </div>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="h-5 w-5 text-soil-400 flex-shrink-0" strokeWidth={1.75} />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-soil-400 flex-shrink-0" strokeWidth={1.75} />
                          )}
                        </button>

                        {isExpanded ? (
                          <div className="px-4 pb-4 animate-slide-up">
                            {/* Region tabs */}
                            <div className="flex gap-1.5 overflow-x-auto scrollbar-hide mb-4 pb-1">
                              {REGIONS.map((region) => {
                                const hasRemedies = !!info.remedies[region];
                                if (!hasRemedies) return null;
                                return (
                                  <button
                                    key={region}
                                    onClick={() => setActiveRegionTab(region)}
                                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${activeRegionTab === region
                                        ? 'bg-leaf-500/15 text-leaf-400'
                                        : 'bg-soil-800 text-soil-400'
                                      }`}
                                  >
                                    {region}
                                  </button>
                                );
                              })}
                            </div>
                            <RemedyList
                              remedies={info.remedies[activeRegionTab] ?? info.remedies.General ?? []}
                              region={activeRegionTab}
                              critical={info.severity === 'Critical'}
                            />
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
