'use client';

import { useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { RotateCcw, Leaf, Camera, ChevronLeft } from 'lucide-react';
import { useModel } from '@/hooks/useModel';
import { preprocessImage, createThumbnail } from '@/lib/imageProcessing';

const CameraCapture = dynamic(() => import('@/components/camera/CameraCapture'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 bg-soil-950 flex items-center justify-center">
      <Leaf className="h-10 w-10 text-leaf-400 animate-breathe" strokeWidth={1.75} />
    </div>
  ),
});

export default function ScanPage() {
  const router = useRouter();
  const [capturedCanvas, setCapturedCanvas] = useState<HTMLCanvasElement | null>(null);
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const { status, progress, loadModel } = useModel();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCapture = useCallback((canvas: HTMLCanvasElement) => {
    setCapturedCanvas(canvas);
    setCapturedUrl(canvas.toDataURL('image/jpeg', 0.9));
    // Flash effect
    setShowFlash(true);
    setTimeout(() => setShowFlash(false), 200);
  }, []);

  const handleUpload = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      handleCapture(canvas);
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(file);
  }, [handleCapture]);

  const handleRetake = useCallback(() => {
    setCapturedCanvas(null);
    setCapturedUrl(null);
    setAnalyzing(false);
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!capturedCanvas) return;
    setAnalyzing(true);

    try {
      const session = await loadModel();
      if (!session) { setAnalyzing(false); return; }

      const { runInference } = await import('@/lib/inference');
      const imageData = await preprocessImage(capturedCanvas);
      const predictions = await runInference(imageData, session);
      const thumbnail = createThumbnail(capturedCanvas);

      sessionStorage.setItem('cropguard-scan-result', JSON.stringify({
        predictions,
        imageData: thumbnail,
        timestamp: Date.now(),
      }));
      router.push('/results');
    } catch (err) {
      console.error('Analysis failed:', err);
      setAnalyzing(false);
    }
  }, [capturedCanvas, loadModel, router]);

  return (
    <>
      {/* Hidden file input for gallery upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Flash overlay */}
      {showFlash ? (
        <div className="fixed inset-0 z-[100] bg-soil-50 animate-flash pointer-events-none" />
      ) : null}

      {capturedCanvas && capturedUrl ? (
        /* Preview mode */
        <div className="fixed inset-0 bg-soil-950 z-30 flex flex-col">
          {/* Back Button (Preview) */}
          <button
            onClick={() => router.push('/')}
            className="absolute top-6 left-6 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-soil-900/60 backdrop-blur-md text-soil-100 border border-soil-700/30 active:scale-95 transition-transform"
            aria-label="Back to Home"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={1.75} />
          </button>

          {/* Captured image */}
          <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={capturedUrl}
              alt="Captured crop photo"
              className="max-w-full max-h-full object-contain animate-page-enter"
              style={{ transform: 'scale(1)' }}
            />
          </div>

          {/* Action area */}
          <div className="bg-soil-900/90 backdrop-blur-[20px] px-5 py-5 pb-safe">
            {analyzing ? (
              <div className="flex flex-col items-center py-4 animate-page-enter">
                <Leaf className="h-10 w-10 text-leaf-400 animate-breathe mb-3" strokeWidth={1.75} />
                {status === 'loading' ? (
                  <div className="w-full max-w-xs">
                    <p className="text-sm text-soil-400 mb-2 text-center">Loading AI model...</p>
                    <div className="h-1 bg-soil-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-leaf-500 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className="text-xs font-mono text-soil-400 mt-1 text-center">{progress}%</p>
                  </div>
                ) : (
                  <p className="text-sm text-soil-400 animate-opacity-pulse">Analyzing your leaf...</p>
                )}
              </div>
            ) : (
              <div className="flex gap-3 animate-slide-up">
                <button
                  onClick={handleRetake}
                  className="flex-1 flex items-center justify-center gap-2 h-touch bg-soil-800 text-soil-200 rounded-md text-base font-medium active:scale-95 transition-transform"
                >
                  <RotateCcw className="h-5 w-5" strokeWidth={1.75} />
                  Retake
                </button>
                <button
                  onClick={handleAnalyze}
                  className="flex-1 flex items-center justify-center gap-2 h-touch bg-leaf-500 text-soil-50 rounded-md text-base font-medium active:scale-95 transition-transform"
                >
                  <Camera className="h-5 w-5" strokeWidth={1.75} />
                  Analyze
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Camera mode — full bleed, no padding, no header */
        <div className="fixed inset-0 bg-soil-950 z-30">
          {/* Back Button */}
          <button
            onClick={() => router.push('/')}
            className="absolute top-6 left-6 z-50 w-10 h-10 flex items-center justify-center rounded-full bg-soil-900/60 backdrop-blur-md text-soil-100 border border-soil-700/30 active:scale-95 transition-transform"
            aria-label="Back to Home"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={1.75} />
          </button>

          <CameraCapture onCapture={handleCapture} onUpload={handleUpload} />
        </div>
      )}
    </>
  );
}
