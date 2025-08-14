"use client";

import { Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface HealthCalendarProps {
  title: string;
  highlightedDates?: number[];
  warningDates?: number[];
}

export function HealthCalendar({ 
  title, 
  highlightedDates = [15], 
  warningDates = [10] 
}: HealthCalendarProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="h-5 w-5" />
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-2 text-center text-sm">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="p-2 font-medium text-muted-foreground">
              {day}
            </div>
          ))}
          {Array.from({ length: 31 }, (_, i) => i + 1).map((date) => (
            <div
              key={date}
              className={`p-2 rounded hover:bg-muted cursor-pointer ${
                highlightedDates.includes(date) ? 'bg-primary text-primary-foreground' : ''
              } ${warningDates.includes(date) ? 'bg-warning/20 text-warning-foreground' : ''}`}
            >
              {date}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
