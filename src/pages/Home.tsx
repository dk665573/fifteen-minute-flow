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
      <div className="max-w-md mx-auto px-6 pt-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-light text-foreground mb-2">15-Minute Timer</h1>
          <p className="text-sm text-muted-foreground">Stay aware of your time</p>
        </div>

        <div className="mb-12">
          <CountdownTimer />
        </div>

        <div className="flex justify-center">
          <Button
            variant={notificationsEnabled ? "default" : "outline"}
            size="lg"
            onClick={toggleNotifications}
            className="gap-2 rounded-full px-8"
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

        <div className="mt-16 p-6 bg-muted rounded-2xl">
          <h2 className="text-sm font-medium text-foreground mb-2">How it works</h2>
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
