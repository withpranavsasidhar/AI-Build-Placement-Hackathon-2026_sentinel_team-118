'use client';

import * as React from 'react';
import { Upload, X, File as FileIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number;
  onFilesSelected?: (files: File[]) => void;
  label?: string;
  description?: string;
  error?: string;
  className?: string;
}

export const FileUpload = ({
  accept,
  multiple,
  maxSize,
  onFilesSelected,
  label,
  description,
  error: propError,
  className,
}: FileUploadProps) => {
  const [selectedFiles, setSelectedFiles] = React.useState<File[]>([]);
  const [error, setError] = React.useState<string | undefined>(propError);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const id = React.useId();

  React.useEffect(() => {
    setError(propError);
  }, [propError]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (maxSize) {
      const oversized = files.filter(f => f.size > maxSize);
      if (oversized.length > 0) {
        setError(`File must be smaller than ${Math.round(maxSize / 1024 / 1024)}MB`);
        return;
      }
    }

    setError(undefined);
    const newFiles = multiple ? [...selectedFiles, ...files] : files;
    setSelectedFiles(newFiles);
    onFilesSelected?.(newFiles);
    if (inputRef.current) inputRef.current.value = '';
  };

  const removeFile = (index: number) => {
    const newFiles = [...selectedFiles];
    newFiles.splice(index, 1);
    setSelectedFiles(newFiles);
    onFilesSelected?.(newFiles);
  };

  return (
    <div className={cn("space-y-3", className)}>
      {(label || description) && (
        <div className="space-y-1">
          {label && <Label htmlFor={id}>{label}</Label>}
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
      )}
      
      <div className="flex items-center gap-4">
        <input
          id={id}
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileChange}
          className="hidden"
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => inputRef.current?.click()}
          className="gap-2"
        >
          <Upload size={16} />
          Choose {multiple ? 'Files' : 'File'}
        </Button>
      </div>

      {error && <p className="text-sm font-medium text-destructive">{error}</p>}

      {selectedFiles.length > 0 && (
        <ul className="space-y-2 mt-4">
          {selectedFiles.map((file, i) => (
            <li key={i} className="flex items-center justify-between p-3 border rounded-md bg-card text-sm">
              <div className="flex items-center gap-3 overflow-hidden">
                <FileIcon size={16} className="text-muted-foreground flex-shrink-0" />
                <span className="truncate font-medium">{file.name}</span>
                <span className="text-muted-foreground text-xs whitespace-nowrap">
                  ({(file.size / 1024).toFixed(1)} KB)
                </span>
              </div>
              <button
                type="button"
                onClick={() => removeFile(i)}
                className="text-muted-foreground hover:text-destructive p-1 rounded-md transition-colors"
                aria-label="Remove file"
              >
                <X size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
