import { BottomNav } from '@/components/BottomNav';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useEffect, useState } from 'react';

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark');
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-md mx-auto px-6 pt-8">
        <h1 className="text-2xl font-light text-foreground mb-8">Settings</h1>

        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-card rounded-2xl border border-border">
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

          <div className="p-4 bg-muted rounded-2xl">
            <h2 className="text-sm font-medium text-foreground mb-2">About</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              15-Minute Timer helps you stay aware of time by breaking your day into 
              15-minute blocks. Track your activities and build better time habits.
            </p>
          </div>

          <div className="p-4 bg-muted rounded-2xl">
            <h2 className="text-sm font-medium text-foreground mb-2">Tips</h2>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Enable notifications to stay on track</li>
              <li>• Tap any time block to add a label</li>
              <li>• Swipe through days to view your history</li>
              <li>• Keep labels short and clear</li>
            </ul>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Settings;
