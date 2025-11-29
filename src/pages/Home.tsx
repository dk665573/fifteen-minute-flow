import { useState, useEffect } from 'react';
import { CountdownTimer } from '@/components/CountdownTimer';
import { BottomNav } from '@/components/BottomNav';
import { Button } from '@/components/ui/button';
import { Bell, BellOff } from 'lucide-react';
import { 
  requestNotificationPermission, 
  scheduleRepeatingNotification, 
  cancelAllNotifications,
  checkNotificationStatus 
} from '@/lib/notifications';
import { useToast } from '@/hooks/use-toast';

const Home = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const checkStatus = async () => {
      const status = await checkNotificationStatus();
      setNotificationsEnabled(status);
    };
    checkStatus();
  }, []);

  const toggleNotifications = async () => {
    if (!notificationsEnabled) {
      const granted = await requestNotificationPermission();
      
      if (granted) {
        await scheduleRepeatingNotification();
        setNotificationsEnabled(true);
        toast({
          title: 'Notifications enabled',
          description: 'You\'ll receive reminders every 15 minutes',
        });
      } else {
        toast({
          title: 'Permission denied',
          description: 'Please enable notifications in your device settings',
          variant: 'destructive',
        });
      }
    } else {
      await cancelAllNotifications();
      setNotificationsEnabled(false);
      toast({
        title: 'Notifications disabled',
        description: 'You won\'t receive reminders anymore',
      });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-md mx-auto px-4 sm:px-6 pt-12 sm:pt-20">
        <div className="text-center mb-10 sm:mb-16 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl font-extralight tracking-tight text-foreground mb-2 sm:mb-3">
            15-Minute Timer
          </h1>
          <p className="text-sm text-muted-foreground">Be aware of your time</p>
        </div>

        <div className="mb-10 sm:mb-16 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <CountdownTimer />
        </div>

        <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <Button
            variant={notificationsEnabled ? "default" : "outline"}
            size="lg"
            onClick={toggleNotifications}
            className={`gap-2 rounded-full px-8 shadow-soft transition-all duration-300 hover:scale-105 ${
              notificationsEnabled ? 'glow-effect' : ''
            }`}
          >
            {notificationsEnabled ? (
              <>
                <Bell className="w-5 h-5" />
                Reminders On
              </>
            ) : (
              <>
                <BellOff className="w-5 h-5" />
                Reminders Off
              </>
            )}
          </Button>
        </div>

        <div 
          className="mt-20 p-8 glass-effect rounded-3xl shadow-soft animate-fade-in-up" 
          style={{ animationDelay: "0.3s" }}
        >
          <h2 className="text-base font-medium text-foreground mb-3">How it works</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Break your day into 15-minute blocks. Get notified every interval to stay aware 
            and track what you're working on. Simple, effective time management.
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Home;
