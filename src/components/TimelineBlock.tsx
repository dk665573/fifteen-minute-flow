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
      className={`group flex items-center gap-4 py-4 px-5 border-b transition-all duration-200 ${
        isCurrentBlock 
          ? 'bg-timer-turquoise-light border-l-4 border-l-primary border-b-border' 
          : 'border-border hover:bg-neutral-50 hover:pl-6'
      }`}
      onClick={() => !isEditing && setIsEditing(true)}
      data-current={isCurrentBlock}
    >
      <div className="text-sm font-medium text-muted-foreground w-14 flex-shrink-0 tabular-nums">
        {block.time}
      </div>
      {isEditing ? (
        <Input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          placeholder="Add label..."
          className="flex-1 h-9 text-base border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0 shadow-sm"
          autoFocus
        />
      ) : (
        <div className="flex-1 text-sm">
          {block.label ? (
            <span className="text-foreground font-medium">{block.label}</span>
          ) : (
            <span className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
              Tap to add label
            </span>
          )}
        </div>
      )}
      {isCurrentBlock && (
        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 animate-glow-pulse" />
      )}
    </div>
  );
};
