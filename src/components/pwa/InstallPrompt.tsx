'use client';

import { useState, useEffect, useRef } from 'react';
import { Download, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function InstallPrompt() {
  const [show, setShow] = useState(false);
  const deferredPromptRef = useRef<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      deferredPromptRef.current = e as BeforeInstallPromptEvent;
      const dismissed = sessionStorage.getItem('cropguard-install-dismissed');
      if (!dismissed) setShow(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    const prompt = deferredPromptRef.current;
    if (!prompt) return;
    await prompt.prompt();
    await prompt.userChoice;
    setShow(false);
    deferredPromptRef.current = null;
  };

  const handleDismiss = () => {
    setShow(false);
    sessionStorage.setItem('cropguard-install-dismissed', '1');
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-24 left-4 right-4 z-50 max-w-app mx-auto bg-soil-900 border border-soil-700/50 rounded-card p-4 shadow-2xl animate-slide-up">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-leaf-500/15 rounded-md">
          <Download className="h-5 w-5 text-leaf-400" strokeWidth={1.75} />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-soil-100 text-sm">Install CropGuard AI</h3>
          <p className="text-xs text-soil-400 mt-1">
            Add to your home screen for offline access and faster scanning.
          </p>
        </div>
        <button onClick={handleDismiss} className="p-1 text-soil-600 hover:text-soil-400">
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>
      <div className="flex gap-2 mt-3">
        <button
          onClick={handleInstall}
          className="flex-1 h-10 bg-leaf-500 text-soil-50 rounded-md text-sm font-medium active:scale-95 transition-transform"
        >
          Install
        </button>
        <button
          onClick={handleDismiss}
          className="flex-1 h-10 text-soil-400 text-sm font-medium active:scale-95 transition-transform"
        >
          Not now
        </button>
      </div>
    </div>
  );
}
