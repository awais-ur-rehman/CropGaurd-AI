'use client';

import { useState, useCallback, useEffect } from 'react';
import { getAllScans, saveScan, deleteScan, clearAllScans, getRecentScans } from '@/lib/db';
import type { ScanHistoryEntry } from '@/types';

export function useScanHistory() {
  const [scans, setScans] = useState<ScanHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllScans();
      setScans(data);
    } catch {
      // IndexedDB may be unavailable in some contexts
    } finally {
      setLoading(false);
    }
  }, []);

  const addScan = useCallback(
    async (entry: Omit<ScanHistoryEntry, 'id'>) => {
      const id = await saveScan(entry);
      await refresh();
      return id;
    },
    [refresh]
  );

  const removeScan = useCallback(
    async (id: number) => {
      await deleteScan(id);
      setScans((prev) => prev.filter((s) => s.id !== id));
    },
    []
  );

  const clearAll = useCallback(async () => {
    await clearAllScans();
    setScans([]);
  }, []);

  const getRecent = useCallback(async (limit: number) => {
    return getRecentScans(limit);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { scans, loading, addScan, removeScan, clearAll, refresh, getRecent };
}
