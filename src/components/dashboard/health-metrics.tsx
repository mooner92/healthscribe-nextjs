"use client";

import { TrendingUp, Heart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface HealthMetricsProps {
  weight: {
    value: number;
    trend: string;
  };
  bloodPressure: {
    value: string;
    trend: string;
  };
  lastCheckup: string;
}

export function HealthMetrics({ weight, bloodPressure, lastCheckup }: HealthMetricsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TrendingUp className="h-5 w-5" />
          <span>Health Metrics</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm font-medium">Weight</span>
            <span className="text-sm">{weight.value}kg</span>
          </div>
          <Progress value={75} className="h-2" />
          <p className="text-xs text-muted-foreground">{weight.trend}</p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm font-medium">Blood Pressure</span>
            <span className="text-sm">{bloodPressure.value}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Heart className="h-4 w-4 text-success" />
            <span className="text-sm text-success">{bloodPressure.trend}</span>
          </div>
        </div>

        <div className="pt-2 border-t">
          <p className="text-xs text-muted-foreground">
            Last Checkup: {lastCheckup}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
