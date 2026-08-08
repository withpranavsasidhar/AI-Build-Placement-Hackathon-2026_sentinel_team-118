'use client';

import * as React from 'react';
import { Camera, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export interface ImageUploadProps {
  value?: string;
  onChange?: (file: File | null) => void;
  accept?: string;
  maxSize?: number;
  aspectRatio?: 'square' | '16:9' | '4:3';
  className?: string;
}

export const ImageUpload = ({
  value,
  onChange,
  accept = 'image/*',
  maxSize,
  aspectRatio = 'square',
  className,
}: ImageUploadProps) => {
  const [preview, setPreview] = React.useState<string | null>(value || null);
  const [error, setError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (value !== undefined) {
      setPreview(value);
    }
  }, [value]);

  const aspectClass = {
    'square': 'aspect-square',
    '16:9': 'aspect-video',
    '4:3': 'aspect-[4/3]',
  }[aspectRatio];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (maxSize && file.size > maxSize) {
      setError(`Image must be smaller than ${Math.round(maxSize / 1024 / 1024)}MB`);
      return;
    }

    setError(null);
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    onChange?.(file);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    setError(null);
    onChange?.(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className={cn("space-y-2 max-w-sm", className)}>
      <div 
        onClick={() => !preview && inputRef.current?.click()}
        className={cn(
          "relative border-2 border-dashed rounded-lg overflow-hidden flex flex-col items-center justify-center transition-colors",
          aspectClass,
          preview ? "border-transparent" : "border-muted-foreground/25 hover:bg-muted cursor-pointer hover:border-muted-foreground/50",
          error && "border-destructive"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />

        {preview ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={preview} 
              alt="Preview" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
              <button
                type="button"
                onClick={handleRemove}
                className="bg-destructive text-destructive-foreground p-2 rounded-full hover:bg-destructive/90 transition-colors"
                aria-label="Remove image"
              >
                <X size={20} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center text-muted-foreground gap-2">
            <Camera size={32} className="opacity-50" />
            <span className="text-sm font-medium">Upload Image</span>
          </div>
        )}
      </div>
      {error && <p className="text-sm font-medium text-destructive">{error}</p>}
    </div>
  );
};
