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
      <div className="relative">
        <div className="text-6xl sm:text-8xl font-extralight tracking-tighter text-foreground mb-2 sm:mb-3 tabular-nums">
          {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
        </div>
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      </div>
      <p className="text-sm text-muted-foreground tracking-wide">until next interval</p>
    </div>
  );
};
