import { useState, useEffect } from 'react';

export const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ minutes: 0, seconds: 0 });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const currentMinutes = now.getMinutes();
      const currentSeconds = now.getSeconds();
      
      const minutesToNext15 = 15 - (currentMinutes % 15);
      const secondsToNext = 60 - currentSeconds;
      
      const totalMinutesLeft = minutesToNext15 - 1;
      const totalSecondsLeft = secondsToNext;
      
      setTimeLeft({
        minutes: totalSecondsLeft === 60 ? minutesToNext15 : totalMinutesLeft,
        seconds: totalSecondsLeft === 60 ? 0 : totalSecondsLeft,
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="text-7xl font-light text-foreground mb-2">
        {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
      </div>
      <p className="text-sm text-muted-foreground">until next interval</p>
    </div>
  );
};
