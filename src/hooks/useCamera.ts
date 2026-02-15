'use client';

import { useState, useRef, useCallback, useEffect } from 'react';

interface UseCameraOptions {
  facingMode?: 'user' | 'environment';
}

export function useCamera(options: UseCameraOptions = {}) {
  const [isActive, setIsActive] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>(
    options.facingMode ?? 'environment'
  );
  const [hasFlash, setHasFlash] = useState(false);
  const [flashOn, setFlashOn] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const stopStream = useCallback(() => {
    const stream = streamRef.current;
    if (stream) {
      for (const track of stream.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    setIsActive(false);
  }, []);

  const startCamera = useCallback(async () => {
    stopStream();
    setError(null);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      // Check flash/torch capability
      const track = stream.getVideoTracks()[0];
      const capabilities = track.getCapabilities?.() as Record<string, unknown> | undefined;
      setHasFlash(!!capabilities?.torch);
      setIsActive(true);
    } catch (err) {
      const message =
        err instanceof DOMException && err.name === 'NotAllowedError'
          ? 'Camera access denied. Please allow camera access in your browser settings.'
          : 'Unable to access camera. Please try uploading an image instead.';
      setError(message);
    }
  }, [facingMode, stopStream]);

  const flipCamera = useCallback(() => {
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  }, []);

  const toggleFlash = useCallback(async () => {
    const track = streamRef.current?.getVideoTracks()[0];
    if (!track) return;

    try {
      await track.applyConstraints({
        advanced: [{ torch: !flashOn } as MediaTrackConstraintSet],
      });
      setFlashOn((prev) => !prev);
    } catch {
      // Flash not supported on this device
    }
  }, [flashOn]);

  const capturePhoto = useCallback((): HTMLCanvasElement | null => {
    const video = videoRef.current;
    if (!video) return null;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(video, 0, 0);

    // Haptic feedback if supported
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }

    return canvas;
  }, []);

  // Restart camera when facingMode changes
  useEffect(() => {
    if (isActive) {
      startCamera();
    }
  }, [facingMode]); // eslint-disable-line react-hooks/exhaustive-deps

  // Cleanup on unmount
  useEffect(() => {
    return stopStream;
  }, [stopStream]);

  return {
    videoRef,
    isActive,
    error,
    hasFlash,
    flashOn,
    facingMode,
    startCamera,
    stopStream,
    flipCamera,
    toggleFlash,
    capturePhoto,
  };
}
