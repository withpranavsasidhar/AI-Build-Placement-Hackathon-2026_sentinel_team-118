'use client';

import { motion } from 'framer-motion';
import { Image as ImageIcon, Download, Eye, ZoomIn, FileText, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const mockEvidence = [
  { id: 1, type: 'image', title: 'Product Image', thumbnail: '📷', size: '2.4 MB' },
  { id: 2, type: 'logo', title: 'Detected Logo', thumbnail: '🏷️', size: '156 KB' },
  { id: 3, type: 'ocr', title: 'OCR Text', thumbnail: '📄', size: '12 KB' },
  { id: 4, type: 'metadata', title: 'Image Metadata', thumbnail: '📋', size: '8 KB' },
];

export function EvidenceGallery() {
  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <ImageIcon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Evidence Gallery</h2>
            <p className="text-sm text-muted-foreground">Collected evidence and attachments</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 gap-4">
          {mockEvidence.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-square rounded-lg bg-muted/30 border border-border/50 overflow-hidden hover:border-primary/50 transition-colors cursor-pointer"
            >
              <div className="absolute inset-0 flex items-center justify-center text-4xl">
                {item.thumbnail}
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button variant="secondary" size="icon" className="h-8 w-8">
                  <Eye className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="icon" className="h-8 w-8">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-background/90 backdrop-blur-sm">
                <div className="text-xs font-medium truncate">{item.title}</div>
                <div className="text-xs text-muted-foreground">{item.size}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <Button variant="outline" size="sm" className="w-full mt-4">
          <FileText className="h-4 w-4 mr-2" />
          View All Evidence
        </Button>
      </div>
    </div>
  );
}
