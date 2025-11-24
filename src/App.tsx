import { CountdownTimer } from '@/components/CountdownTimer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Clock className="w-10 h-10 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Time Until</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Track the remaining time until the end of various periods
          </p>
        </div>

        <Tabs defaultValue="day" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="day">Day</TabsTrigger>
            <TabsTrigger value="week">Week</TabsTrigger>
            <TabsTrigger value="month">Month</TabsTrigger>
            <TabsTrigger value="quarter">Quarter</TabsTrigger>
            <TabsTrigger value="year">Year</TabsTrigger>
          </TabsList>

          <TabsContent value="day" className="space-y-4">
            <CountdownTimer
              type="day"
              title="End of Day"
              description="Time remaining until midnight"
            />
          </TabsContent>

          <TabsContent value="week" className="space-y-4">
            <CountdownTimer
              type="week"
              title="End of Week"
              description="Time remaining until Sunday midnight"
            />
          </TabsContent>

          <TabsContent value="month" className="space-y-4">
            <CountdownTimer
              type="month"
              title="End of Month"
              description="Time remaining until the last day of this month"
            />
          </TabsContent>

          <TabsContent value="quarter" className="space-y-4">
            <CountdownTimer
              type="quarter"
              title="End of Quarter"
              description="Time remaining until the end of this fiscal quarter"
            />
          </TabsContent>

          <TabsContent value="year" className="space-y-4">
            <CountdownTimer
              type="year"
              title="End of Year"
              description="Time remaining until December 31st"
            />
          </TabsContent>
        </Tabs>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Updates in real-time every 10 milliseconds</p>
        </div>
      </div>
    </div>
  );
}

export default App;
