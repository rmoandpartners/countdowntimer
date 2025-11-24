import { useState, useEffect } from 'react';
import { calculateTimeRemaining, getEndDate } from '@/lib/countdown';
import type { TimeRemaining, CountdownType } from '@/lib/countdown';

export function useCountdown(type: CountdownType): TimeRemaining {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>(() => {
    const endDate = getEndDate(type);
    return calculateTimeRemaining(endDate);
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const endDate = getEndDate(type);
      const remaining = calculateTimeRemaining(endDate);
      setTimeRemaining(remaining);

      if (remaining.totalMilliseconds === 0) {
        clearInterval(interval);
      }
    }, 10);

    return () => clearInterval(interval);
  }, [type]);

  return timeRemaining;
}
