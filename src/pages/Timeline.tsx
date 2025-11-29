import { useState, useEffect } from 'react';
import { BottomNav } from '@/components/BottomNav';
import { TimelineBlock } from '@/components/TimelineBlock';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { loadDayData, updateBlockLabel, DayData } from '@/lib/storage';

const Timeline = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dayData, setDayData] = useState<DayData | null>(null);
  const [currentBlock, setCurrentBlock] = useState<string>('');

  useEffect(() => {
    const dateStr = selectedDate.toISOString().split('T')[0];
    const data = loadDayData(dateStr);
    setDayData(data);
    
    // Scroll to current time block on mount for today
    if (selectedDate.toDateString() === new Date().toDateString()) {
      setTimeout(() => {
        const currentBlockEl = document.querySelector('[data-current="true"]');
        if (currentBlockEl) {
          currentBlockEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }, [selectedDate]);

  useEffect(() => {
    const updateCurrentBlock = () => {
      const now = new Date();
      const hour = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes();
      const roundedMinutes = Math.floor(minutes / 15) * 15;
      const minuteStr = roundedMinutes.toString().padStart(2, '0');
      setCurrentBlock(`${hour}:${minuteStr}`);
    };

    updateCurrentBlock();
    const interval = setInterval(updateCurrentBlock, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const handlePrevDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    setSelectedDate(newDate);
  };

  const handleNextDay = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    setSelectedDate(newDate);
  };

  const handleToday = () => {
    setSelectedDate(new Date());
  };

  const handleBlockUpdate = (time: string, label: string) => {
    const dateStr = selectedDate.toISOString().split('T')[0];
    updateBlockLabel(dateStr, time, label);
    setDayData(loadDayData(dateStr));
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const isToday = selectedDate.toDateString() === new Date().toDateString();

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-md mx-auto">
        <div className="sticky top-0 glass-effect border-b border-border/50 z-10 shadow-soft animate-fade-in pt-8 sm:pt-12">
          <div className="flex items-center justify-between px-5 py-5">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrevDay}
              className="rounded-full hover:bg-muted transition-all hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <div className="text-center">
              <h2 className="text-lg font-semibold text-foreground tracking-tight">
                {formatDate(selectedDate)}
              </h2>
              {!isToday && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleToday}
                  className="text-xs text-primary h-6 px-3 mt-1 hover:bg-timer-turquoise-light rounded-full"
                >
                  Jump to Today
                </Button>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={handleNextDay}
              className="rounded-full hover:bg-muted transition-all hover:scale-110"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="divide-y divide-border">
          {dayData?.blocks.map((block, index) => (
            <div
              key={block.time}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.01}s` }}
            >
              <TimelineBlock
                block={block}
                onUpdate={handleBlockUpdate}
                isCurrentBlock={isToday && block.time === currentBlock}
              />
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Timeline;
