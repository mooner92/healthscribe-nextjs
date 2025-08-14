"use client";

import { useState } from "react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { ProfileHeader } from "@/components/dashboard/profile-header";
import { ScheduleCard } from "@/components/dashboard/schedule-card";
import { PatientsList } from "@/components/dashboard/patients-list";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { HealthMetrics } from "@/components/dashboard/health-metrics";
import { HealthCalendar } from "@/components/dashboard/health-calendar";
import { SecurityStatus } from "@/components/dashboard/security-status";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Share2, Shield, Pill, Heart, Activity } from "lucide-react";

export function PatientDashboard() {
  const [healthData] = useState({
    profile: {
      name: "John Patient",
      age: 35,
      healthId: "ABHA-1234-5678",
      phone: "010-1234-5678"
    },
    recentRecords: [
      {
        id: 1,
        date: "2024-01-15",
        doctor: "Dr. Lee",
        hospital: "Seoul National Hospital",
        type: "Regular Checkup",
        status: "Completed",
        hasReport: true
      },
      {
        id: 2,
        date: "2024-01-10",
        doctor: "Dr. Park",
        hospital: "Yonsei University Hospital",
        type: "Blood Test",
        status: "Waiting for Results",
        hasReport: false
      }
    ],
    healthStats: {
      weight: { value: 72, trend: "+0.5kg", change: "up" },
      bloodPressure: { value: "120/80", trend: "Normal", change: "stable" },
      lastCheckup: "2024-01-15"
    }
  });

  const securityItems = [
    { label: "Data Encryption", status: "Active", variant: "default" as const },
    { label: "Two-Factor Auth", status: "Setup Required", variant: "outline" as const }
  ];

  const medications = [
    { name: "Hypertension Medication", frequency: "Daily", status: "Active" },
    { name: "Vitamin D", frequency: "3x per week", status: "Active" }
  ];

  const upcomingAppointments = [
    { date: "2024-01-20", time: "10:00", doctor: "Dr. Lee", type: "Follow-up" },
    { date: "2024-01-25", time: "14:30", doctor: "Dr. Park", type: "Blood Test" }
  ];

  return (
    <PortalLayout userType="patient">
      <div className="space-y-6">
        <ProfileHeader
          name={healthData.profile.name}
          title={`Age: ${healthData.profile.age}`}
          hospital="HealthID"
          department={healthData.profile.healthId}
          stats={{}}
          userType="patient"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <ScheduleCard
              appointments={healthData.recentRecords.map(record => ({
                id: record.id,
                time: record.date,
                patient: record.doctor,
                type: record.type,
                status: record.status,
                hasReport: record.hasReport
              }))}
              title="Recent Medical Records"
              showTime={false}
            />

            {/* Upcoming Appointments */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>Upcoming Appointments</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingAppointments.map((appointment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-medium">{appointment.type}</h4>
                        <Badge variant="outline">Upcoming</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{appointment.doctor}</p>
                      <p className="text-sm text-muted-foreground">{appointment.date} at {appointment.time}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Reschedule
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <HealthCalendar
              title="Health Schedule Calendar"
              highlightedDates={[15]}
              warningDates={[10]}
            />
          </div>

          <div className="space-y-4">
            <HealthMetrics
              weight={healthData.healthStats.weight}
              bloodPressure={healthData.healthStats.bloodPressure}
              lastCheckup={healthData.healthStats.lastCheckup}
            />

            {/* Medications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Pill className="h-5 w-5" />
                  <span>Current Medications</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {medications.map((med, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{med.name}</p>
                        <p className="text-xs text-muted-foreground">{med.frequency}</p>
                      </div>
                      <Badge variant="default" className="text-xs">{med.status}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <SecurityStatus
              title="Security Status"
              items={securityItems}
            />

            {/* Action Buttons */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full justify-start" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Medical Records
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share with Other Hospitals
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Shield className="h-4 w-4 mr-2" />
                  Set Temporary Access
                </Button>
              </CardContent>
            </Card>

            <QuickActions userType="patient" />
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}