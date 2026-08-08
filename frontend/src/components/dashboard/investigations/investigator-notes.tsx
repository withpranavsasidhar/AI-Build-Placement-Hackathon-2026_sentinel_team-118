'use client';

import { motion } from 'framer-motion';
import { FileText, Plus, Save, Pin, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export function InvestigatorNotes() {
  const [notes, setNotes] = useState('');
  const [pinnedNotes, setPinnedNotes] = useState<string[]>([]);

  const addNote = () => {
    if (notes.trim()) {
      setPinnedNotes([...pinnedNotes, notes]);
      setNotes('');
    }
  };

  const removePinnedNote = (index: number) => {
    setPinnedNotes(pinnedNotes.filter((_, i) => i !== index));
  };

  return (
    <div className="sentinel-card border border-border/50 rounded-xl bg-card/50 backdrop-blur-sm overflow-hidden">
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Investigator Notes</h2>
            <p className="text-sm text-muted-foreground">Case documentation and observations</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Add Note</label>
          <Textarea
            placeholder="Add your investigation notes here..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-[100px] resize-none"
          />
          <div className="flex gap-2 mt-2">
            <Button onClick={addNote} size="sm" disabled={!notes.trim()}>
              <Plus className="h-4 w-4 mr-2" />
              Add Note
            </Button>
            <Button variant="outline" size="sm">
              <Save className="h-4 w-4 mr-2" />
              Save All
            </Button>
          </div>
        </div>

        {pinnedNotes.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Pin className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Pinned Notes</span>
            </div>
            <div className="space-y-2">
              {pinnedNotes.map((note, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-lg bg-muted/30 border border-border/50 relative"
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={() => removePinnedNote(index)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                  <p className="text-sm pr-6">{note}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
