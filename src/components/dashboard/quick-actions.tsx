"use client";

import { TrendingUp, FileText, MessageSquare, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface QuickActionsProps {
  userType: 'doctor' | 'patient';
}

export function QuickActions({ userType }: QuickActionsProps) {
  const doctorActions = [
    { icon: FileText, label: "Create AI Report" },
    { icon: MessageSquare, label: "Send Message" },
    { icon: Calendar, label: "Schedule Appointment" }
  ];

  const patientActions = [
    { icon: FileText, label: "Download Records" },
    { icon: MessageSquare, label: "Contact Doctor" },
    { icon: Calendar, label: "Book Appointment" }
  ];

  const actions = userType === 'doctor' ? doctorActions : patientActions;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TrendingUp className="h-5 w-5" />
          <span>Quick Actions</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {actions.map((action, index) => (
          <Button key={index} className="w-full justify-start" variant="outline">
            <action.icon className="h-4 w-4 mr-2" />
            {action.label}
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
