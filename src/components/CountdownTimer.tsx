import { useCountdown } from '@/hooks/useCountdown';
import { formatNumber, formatMilliseconds } from '@/lib/countdown';
import type { CountdownType } from '@/lib/countdown';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface CountdownTimerProps {
  type: CountdownType;
  title: string;
  description: string;
}

export function CountdownTimer({ type, title, description }: CountdownTimerProps) {
  const { minutes, seconds, milliseconds } = useCountdown(type);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center gap-2">
          <div className="flex flex-col items-center">
            <div className="text-5xl font-bold tabular-nums">
              {formatNumber(minutes)}
            </div>
            <div className="text-sm text-muted-foreground mt-1">Minutes</div>
          </div>
          <div className="text-4xl font-bold text-muted-foreground">:</div>
          <div className="flex flex-col items-center">
            <div className="text-5xl font-bold tabular-nums">
              {formatNumber(seconds)}
            </div>
            <div className="text-sm text-muted-foreground mt-1">Seconds</div>
          </div>
          <div className="text-4xl font-bold text-muted-foreground">.</div>
          <div className="flex flex-col items-center">
            <div className="text-5xl font-bold tabular-nums">
              {formatMilliseconds(milliseconds)}
            </div>
            <div className="text-sm text-muted-foreground mt-1">Milliseconds</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
