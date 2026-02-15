'use client';

import { useEffect } from 'react';
import { SwitchCamera, Zap, ZapOff, ImagePlus } from 'lucide-react';
import { useCamera } from '@/hooks/useCamera';

interface CameraCaptureProps {
  onCapture: (canvas: HTMLCanvasElement) => void;
  onUpload: () => void;
}

/* Leaf-shaped viewfinder SVG with animated dashed stroke */
const LeafViewfinder = () => (
  <svg className="w-56 h-72 text-soil-200" viewBox="0 0 180 240" fill="none">
    <path
      d="M90 10 C90 10, 20 70, 20 140 C20 185, 50 230, 90 230 C130 230, 160 185, 160 140 C160 70, 90 10, 90 10Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeDasharray="8 6"
      className="animate-dash"
      opacity="0.6"
    />
  </svg>
);

export default function CameraCapture({ onCapture, onUpload }: CameraCaptureProps) {
  const {
    videoRef,
    isActive,
    error,
    hasFlash,
    flashOn,
    startCamera,
    flipCamera,
    toggleFlash,
    capturePhoto,
  } = useCamera();

  useEffect(() => {
    startCamera();
  }, [startCamera]);

  const handleCapture = () => {
    if (navigator.vibrate) navigator.vibrate(10);
    const canvas = capturePhoto();
    if (canvas) {
      onCapture(canvas);
    }
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full px-8 text-center">
        <svg className="w-16 h-16 text-soil-600 mb-4" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="1">
          <rect x="10" y="20" width="60" height="45" rx="8" />
          <circle cx="40" cy="42" r="12" />
          <path d="M25 20 L30 12 L50 12 L55 20" />
        </svg>
        <p className="text-soil-400 text-base mb-4">{error}</p>
        <button
          onClick={onUpload}
          className="flex items-center gap-2 px-5 py-3 bg-soil-800 text-soil-200 rounded-md min-h-touch"
        >
          <ImagePlus className="h-5 w-5" strokeWidth={1.75} />
          Upload from gallery
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {/* Camera feed */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Vignette overlay */}
      <div className="absolute inset-0 vignette pointer-events-none" />

      {/* Leaf viewfinder centered */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" style={{ paddingBottom: '200px' }}>
        <LeafViewfinder />
        <p className="text-soil-200 text-sm font-medium mt-3" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
          Align leaf within frame
        </p>
      </div>

      {/* Bottom control strip — moved up to avoid nav overlap */}
      <div className="absolute bottom-24 left-0 right-0 py-4 px-6 flex justify-center">
        <div className="flex items-center justify-between w-full max-w-[320px] bg-soil-900/60 backdrop-blur-md rounded-full px-6 py-3 border border-soil-700/30 shadow-lg">
          {/* Gallery button */}
          <button
            onClick={onUpload}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-soil-800/80 text-soil-200 active:scale-95 transition-transform"
            aria-label="Upload from gallery"
          >
            <ImagePlus className="h-5 w-5" strokeWidth={1.75} />
          </button>

          {/* Capture button */}
          <button
            onClick={handleCapture}
            disabled={!isActive}
            className="relative w-16 h-16 flex items-center justify-center disabled:opacity-50 active:scale-95 transition-transform -mt-8 bg-soil-900 rounded-full border-4 border-soil-900"
            aria-label="Capture photo"
          >
            {/* Outer ring */}
            <span className="absolute inset-0 rounded-full border-[3px] border-soil-50" />
            {/* Inner fill */}
            <span className="w-12 h-12 rounded-full bg-soil-50 shadow-inner" />
          </button>

          {/* Flash / Flip toggle */}
          <div className="flex flex-col gap-2">
            {hasFlash ? (
              <button
                onClick={toggleFlash}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-soil-800/80 text-soil-200 active:scale-95 transition-transform"
                aria-label={flashOn ? 'Turn off flash' : 'Turn on flash'}
              >
                {flashOn ? (
                  <Zap className="h-5 w-5 text-amber-warn" strokeWidth={1.75} />
                ) : (
                  <ZapOff className="h-5 w-5" strokeWidth={1.75} />
                )}
              </button>
            ) : (
              <button
                onClick={flipCamera}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-soil-800/80 text-soil-200 active:scale-95 transition-transform"
                aria-label="Flip camera"
              >
                <SwitchCamera className="h-5 w-5" strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
