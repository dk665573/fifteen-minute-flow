import { BottomNav } from '@/components/BottomNav';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useEffect, useState } from 'react';
import { getScheduleSettings, saveScheduleSettings } from '@/lib/storage';
import { useToast } from '@/hooks/use-toast';

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [startHour, setStartHour] = useState(6);
  const [endHour, setEndHour] = useState(20);
  const { toast } = useToast();

  useEffect(() => {
    // Check localStorage first for theme preference
    const savedTheme = localStorage.getItem('theme');
    const isDark = savedTheme === 'dark' || 
      (!savedTheme && document.documentElement.classList.contains('dark'));
    
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    setDarkMode(isDark);
    
    const settings = getScheduleSettings();
    setStartHour(settings.startHour);
    setEndHour(settings.endHour);
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    
    setDarkMode(newDarkMode);
  };

  const handleStartHourChange = (value: string) => {
    const newStart = parseInt(value);
    if (newStart >= endHour) {
      toast({
        title: 'Invalid time range',
        description: 'Start time must be before end time',
        variant: 'destructive',
      });
      return;
    }
    setStartHour(newStart);
    saveScheduleSettings({ startHour: newStart, endHour });
    toast({
      title: 'Schedule updated',
      description: 'Your timeline will refresh with the new hours',
    });
  };

  const handleEndHourChange = (value: string) => {
    const newEnd = parseInt(value);
    if (newEnd <= startHour) {
      toast({
        title: 'Invalid time range',
        description: 'End time must be after start time',
        variant: 'destructive',
      });
      return;
    }
    setEndHour(newEnd);
    saveScheduleSettings({ startHour, endHour: newEnd });
    toast({
      title: 'Schedule updated',
      description: 'Your timeline will refresh with the new hours',
    });
  };

  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-md mx-auto px-4 sm:px-6 pt-12 sm:pt-20">
        <h1 className="text-3xl font-extralight tracking-tight text-foreground mb-10 animate-fade-in">
          Settings
        </h1>

        <div className="space-y-5">
          <div className="p-6 glass-effect rounded-3xl border border-border/50 shadow-soft animate-fade-in-up">
            <h2 className="text-base font-semibold mb-2">Timeline Schedule</h2>
            <p className="text-sm text-muted-foreground mb-5">
              Set your active hours to customize your timeline view
            </p>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="start-hour" className="text-sm font-medium mb-2 block">
                  Start Time
                </Label>
                <Select value={startHour.toString()} onValueChange={handleStartHourChange}>
                  <SelectTrigger id="start-hour">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {hours.map(h => (
                      <SelectItem key={h} value={h.toString()}>
                        {h.toString().padStart(2, '0')}:00
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="end-hour" className="text-sm font-medium mb-2 block">
                  End Time
                </Label>
                <Select value={endHour.toString()} onValueChange={handleEndHourChange}>
                  <SelectTrigger id="end-hour">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {hours.map(h => (
                      <SelectItem key={h} value={h.toString()}>
                        {h.toString().padStart(2, '0')}:00
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div 
            className="flex items-center justify-between p-6 glass-effect rounded-3xl border border-border/50 shadow-soft animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            <div>
              <Label htmlFor="dark-mode" className="text-base font-medium">
                Dark Mode
              </Label>
              <p className="text-sm text-muted-foreground mt-1">
                Switch between light and dark theme
              </p>
            </div>
            <Switch
              id="dark-mode"
              checked={darkMode}
              onCheckedChange={toggleDarkMode}
            />
          </div>

          <div 
            className="p-6 bg-muted rounded-3xl animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <h2 className="text-sm font-semibold text-foreground mb-2">About</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              15-Minute Timer helps you stay aware of time by breaking your day into 
              15-minute blocks. Track your activities and build better time habits.
              All your data is saved locally on your device.
            </p>
          </div>

          <div 
            className="p-6 bg-muted rounded-3xl animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <h2 className="text-sm font-semibold text-foreground mb-2">Tips</h2>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Enable notifications to stay on track</li>
              <li>• Tap any time block to add a label</li>
              <li>• Swipe through days to view your history</li>
              <li>• Keep labels short and clear</li>
              <li>• Adjust your schedule to match your work hours</li>
            </ul>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Settings;
