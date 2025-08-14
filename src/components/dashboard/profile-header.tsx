"use client";

import { Calendar, Bell } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProfileHeaderProps {
  name: string;
  title: string;
  hospital: string;
  department: string;
  image?: string;
  stats: {
    appointments?: number;
    waitingPatients?: number;
    aiReports?: number;
  };
  userType: 'doctor' | 'patient';
}

export function ProfileHeader({ 
  name, 
  title, 
  hospital, 
  department, 
  image, 
  stats,
  userType 
}: ProfileHeaderProps) {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={image} alt={name} />
            <AvatarFallback className="text-lg">{getInitials(name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle className="text-xl">{name} {title}</CardTitle>
            <CardDescription>
              {hospital} | {department}
            </CardDescription>
            {userType === 'doctor' && (
              <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                <span>Today's Appointments: {stats.appointments}</span>
                <span>Waiting Patients: {stats.waitingPatients}</span>
                <span>AI Reports: {stats.aiReports}</span>
              </div>
            )}
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              {userType === 'doctor' ? 'Schedule Management' : 'View Schedule'}
            </Button>
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </Button>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
}
