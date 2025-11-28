import { useState } from 'react';
import { TimeBlock } from '@/lib/storage';
import { Input } from '@/components/ui/input';

interface TimelineBlockProps {
  block: TimeBlock;
  onUpdate: (time: string, label: string) => void;
  isCurrentBlock: boolean;
}

export const TimelineBlock = ({ block, onUpdate, isCurrentBlock }: TimelineBlockProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [label, setLabel] = useState(block.label);

  const handleSave = () => {
    onUpdate(block.time, label);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setLabel(block.label);
      setIsEditing(false);
    }
  };

  return (
    <div 
      className={`flex items-center gap-4 py-3 px-4 border-b border-border transition-colors ${
        isCurrentBlock ? 'bg-timer-orange-light' : 'hover:bg-neutral-50'
      }`}
      onClick={() => !isEditing && setIsEditing(true)}
      data-current={isCurrentBlock}
    >
      <div className="text-sm font-medium text-muted-foreground w-16 flex-shrink-0">
        {block.time}
      </div>
      {isEditing ? (
        <Input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          placeholder="Add label..."
          className="flex-1 h-8 text-sm"
          autoFocus
        />
      ) : (
        <div className="flex-1 text-sm">
          {block.label ? (
            <span className="text-foreground">{block.label}</span>
          ) : (
            <span className="text-muted-foreground">Tap to add label</span>
          )}
        </div>
      )}
      {isCurrentBlock && (
        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
      )}
    </div>
  );
};
