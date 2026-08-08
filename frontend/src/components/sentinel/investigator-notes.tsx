'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, Clock, Trash2, Edit2, Check, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export interface Note {
  id: string;
  content: string;
  author: string;
  timestamp: string;
  edited?: boolean;
}

export interface InvestigatorNotesProps {
  notes: Note[];
  onAddNote?: (content: string) => void;
  onEditNote?: (id: string, content: string) => void;
  onDeleteNote?: (id: string) => void;
  placeholder?: string;
  className?: string;
}

export const InvestigatorNotes = ({
  notes,
  onAddNote,
  onEditNote,
  onDeleteNote,
  placeholder = "Add a new investigation note...",
  className
}: InvestigatorNotesProps) => {
  const [newNote, setNewNote] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');

  const handleAdd = () => {
    if (newNote.trim() && onAddNote) {
      onAddNote(newNote.trim());
      setNewNote('');
    }
  };

  const handleStartEdit = (note: Note) => {
    setEditingId(note.id);
    setEditContent(note.content);
  };

  const handleSaveEdit = () => {
    if (editingId && editContent.trim() && onEditNote) {
      onEditNote(editingId, editContent.trim());
    }
    setEditingId(null);
  };

  return (
    <div className={cn("sentinel-card flex flex-col h-full", className)}>
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-muted-foreground" />
          <h3 className="font-semibold text-sm uppercase tracking-wide">Investigator Notes</h3>
        </div>
        <Badge variant="secondary" className="px-2 py-0.5 rounded-full">{notes.length}</Badge>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 min-h-[200px]">
        {notes.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground/60 gap-2">
            <MessageSquare className="w-8 h-8 opacity-20" />
            <p className="text-sm">No notes recorded yet</p>
          </div>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="group flex flex-col gap-2 p-3 rounded-md bg-muted/20 border border-border/50 hover:bg-muted/30 transition-colors">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-foreground/90">{note.author}</span>
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(note.timestamp).toLocaleString(undefined, {
                      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                    })}
                  </span>
                  {note.edited && <span className="text-muted-foreground/60 text-[10px] italic">(edited)</span>}
                </div>
                
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {onEditNote && (
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleStartEdit(note)}>
                      <Edit2 className="w-3 h-3" />
                    </Button>
                  )}
                  {onDeleteNote && (
                    <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive hover:text-destructive" onClick={() => onDeleteNote(note.id)}>
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  )}
                </div>
              </div>

              {editingId === note.id ? (
                <div className="flex flex-col gap-2">
                  <Textarea 
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="min-h-[60px] text-sm resize-none"
                    autoFocus
                  />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => setEditingId(null)}>
                      <X className="w-3 h-3 mr-1" /> Cancel
                    </Button>
                    <Button variant="default" size="sm" className="h-7 text-xs" onClick={handleSaveEdit}>
                      <Check className="w-3 h-3 mr-1" /> Save
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
                  {note.content}
                </p>
              )}
            </div>
          ))
        )}
      </div>

      {onAddNote && (
        <div className="p-4 border-t border-border/50 bg-muted/10 flex flex-col gap-3">
          <Textarea 
            placeholder={placeholder}
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            className="resize-none min-h-[80px]"
          />
          <div className="flex justify-end">
            <Button onClick={handleAdd} disabled={!newNote.trim()}>
              Add Note
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvestigatorNotes;
