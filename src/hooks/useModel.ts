'use client';

import { useState, useRef, useCallback } from 'react';
import type { InferenceSession } from 'onnxruntime-web';
import type { ModelLoadingState } from '@/types';

export function useModel() {
  const [state, setState] = useState<ModelLoadingState>({
    status: 'idle',
    progress: 0,
  });
  const sessionRef = useRef<InferenceSession | null>(null);

  const loadModel = useCallback(async () => {
    if (sessionRef.current) {
      setState({ status: 'ready', progress: 100 });
      return sessionRef.current;
    }

    setState({ status: 'loading', progress: 0 });

    try {
      // Dynamic import to avoid loading onnxruntime-web in SSR (bundle-dynamic-imports rule)
      const { getModelSession } = await import('@/lib/inference');
      const session = await getModelSession((progress) => {
        setState({ status: 'loading', progress });
      });

      sessionRef.current = session;
      setState({ status: 'ready', progress: 100 });
      return session;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load model';
      setState({ status: 'error', progress: 0, error: message });
      return null;
    }
  }, []);

  return { ...state, session: sessionRef.current, loadModel };
}
