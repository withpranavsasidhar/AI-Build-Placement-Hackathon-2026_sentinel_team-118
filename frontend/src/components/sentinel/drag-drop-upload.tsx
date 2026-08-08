'use client';

import * as React from 'react';
import { UploadCloud, X, File as FileIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';

export interface DragDropUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  maxFiles?: number;
  onFilesSelected?: (files: File[]) => void;
  label?: string;
  description?: string;
  error?: string;
  children?: React.ReactNode;
  className?: string;
}

export const DragDropUpload = ({
  accept,
  multiple,
  maxSize,
  maxFiles,
  onFilesSelected,
  label,
  description,
  error: propError,
  children,
  className,
}: DragDropUploadProps) => {
  const [isDragging, setIsDragging] = React.useState(false);
  const [selectedFiles, setSelectedFiles] = React.useState<File[]>([]);
  const [error, setError] = React.useState<string | undefined>(propError);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const id = React.useId();

  React.useEffect(() => {
    setError(propError);
  }, [propError]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFiles = (files: File[]) => {
    if (!files.length) return;

    let validFiles = files;

    if (maxSize) {
      const oversized = validFiles.some(f => f.size > maxSize);
      if (oversized) {
        setError(`Files must be smaller than ${Math.round(maxSize / 1024 / 1024)}MB`);
        validFiles = validFiles.filter(f => f.size <= maxSize);
      }
    }

    let newFiles = multiple ? [...selectedFiles, ...validFiles] : [validFiles[0]];

    if (maxFiles && newFiles.length > maxFiles) {
      setError(`You can only upload up to ${maxFiles} files`);
      newFiles = newFiles.slice(0, maxFiles);
    }

    if (validFiles.length > 0 && !propError) {
       setError(undefined);
    }

    setSelectedFiles(newFiles);
    onFilesSelected?.(newFiles);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(Array.from(e.dataTransfer.files));
      e.dataTransfer.clearData();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(Array.from(e.target.files));
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...selectedFiles];
    newFiles.splice(index, 1);
    setSelectedFiles(newFiles);
    onFilesSelected?.(newFiles);
  };

  return (
    <div className={cn("space-y-4", className)}>
      {(label || description) && (
        <div className="space-y-1">
          {label && <Label htmlFor={id}>{label}</Label>}
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      )}

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "relative p-8 border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-200",
          isDragging 
            ? "border-primary bg-primary/5" 
            : "border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50",
          error && "border-destructive/50 hover:border-destructive"
        )}
      >
        <input
          id={id}
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleChange}
          className="hidden"
        />
        
        {children || (
          <div className="flex flex-col items-center gap-3">
            <div className={cn(
              "p-3 rounded-full transition-colors",
              isDragging ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
            )}>
              <UploadCloud size={24} />
            </div>
            <div>
              <p className="text-sm font-medium">
                Drag and drop your {multiple ? 'files' : 'file'} here, or{' '}
                <span className="text-primary hover:underline">click to browse</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {accept ? `Supports: ${accept.split(',').join(', ')}` : 'All file types supported'}
                {maxSize && ` up to ${Math.round(maxSize / 1024 / 1024)}MB`}
              </p>
            </div>
          </div>
        )}
      </div>

      {error && <p className="text-sm font-medium text-destructive">{error}</p>}

      {selectedFiles.length > 0 && (
        <div className="space-y-2">
          {selectedFiles.map((file, i) => (
            <div key={`${file.name}-${i}`} className="flex items-center justify-between p-3 border rounded-lg bg-card text-sm">
              <div className="flex items-center gap-3 overflow-hidden">
                <FileIcon size={16} className="text-primary flex-shrink-0" />
                <span className="truncate font-medium">{file.name}</span>
                <span className="text-muted-foreground text-xs whitespace-nowrap">
                  ({(file.size / 1024).toFixed(1)} KB)
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(i);
                }}
                className="text-muted-foreground hover:text-destructive p-1.5 hover:bg-muted rounded-md transition-colors"
                aria-label="Remove file"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
