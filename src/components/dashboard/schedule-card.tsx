"use client";

import { Clock, FileText } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Appointment {
  id: number;
  time: string;
  patient: string;
  type: string;
  status: string;
  hasReport: boolean;
}

interface ScheduleCardProps {
  appointments: Appointment[];
  title: string;
  showTime?: boolean;
}

export function ScheduleCard({ appointments, title, showTime = true }: ScheduleCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Clock className="h-5 w-5" />
          <span>{title}</span>
        </CardTitle>
        <CardDescription>
          {new Date().toLocaleDateString('en-US', { 
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            weekday: 'long'
          })}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {appointments.map((appointment) => (
          <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center space-x-4">
              {showTime && (
                <div className="text-sm font-medium text-muted-foreground w-16">
                  {appointment.time}
                </div>
              )}
              <div className="flex-1">
                <h4 className="font-medium">{appointment.patient}</h4>
                <p className="text-sm text-muted-foreground">{appointment.type}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant={appointment.status === "Completed" ? "default" : "secondary"}>
                {appointment.status}
              </Badge>
              {appointment.hasReport && (
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-1" />
                  View Report
                </Button>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
