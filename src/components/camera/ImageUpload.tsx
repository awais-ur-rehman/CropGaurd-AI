'use client';

import { useRef, useCallback } from 'react';
import { ImagePlus } from 'lucide-react';

interface ImageUploadProps {
  onImageSelected: (canvas: HTMLCanvasElement) => void;
}

export default function ImageUpload({ onImageSelected }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0);
        onImageSelected(canvas);
        URL.revokeObjectURL(img.src);
      };
      img.src = URL.createObjectURL(file);
    },
    [onImageSelected]
  );

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload image from gallery"
      />
      <button
        onClick={() => inputRef.current?.click()}
        className="flex items-center gap-2 px-4 py-2.5 bg-surface-elevated text-zinc-300 rounded-full border border-zinc-700 hover:bg-zinc-700 active:bg-zinc-600 transition-colors min-h-touch"
      >
        <ImagePlus className="h-5 w-5" />
        <span>Upload from gallery</span>
      </button>
    </>
  );
}
