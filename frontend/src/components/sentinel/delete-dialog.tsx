'use client';

import * as React from 'react';
import { Trash2 } from 'lucide-react';
import { ConfirmationDialog } from './confirmation-dialog';

export interface DeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  itemName: string;
  itemType?: string;
  onConfirm: () => void;
  loading?: boolean;
}

export function DeleteDialog({
  open,
  onOpenChange,
  title,
  itemName,
  itemType = 'item',
  onConfirm,
  loading = false,
}: DeleteDialogProps) {
  const displayTitle = title || `Delete ${itemType}`;
  const description = `Are you sure you want to delete ${itemType} "${itemName}"? This action cannot be undone.`;

  return (
    <ConfirmationDialog
      open={open}
      onOpenChange={onOpenChange}
      title={displayTitle}
      description={description}
      confirmLabel="Delete"
      variant="danger"
      onConfirm={onConfirm}
      loading={loading}
      icon={<Trash2 className="h-6 w-6 text-red-600 dark:text-red-500" />}
    />
  );
}
