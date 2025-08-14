"use client";

import { useState } from "react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { ProfileHeader } from "@/components/dashboard/profile-header";
import { ScheduleCard } from "@/components/dashboard/schedule-card";
import { PatientsList } from "@/components/dashboard/patients-list";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { StatisticsCard } from "@/components/dashboard/statistics-card";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Users, FileText, Clock, CheckCircle, AlertCircle } from "lucide-react";

export function DoctorDashboard() {
  const doctorInfo = {
    name: "Dr. Smith",
    title: "Cardiologist",
    hospital: "Seoul National Hospital",
    department: "Cardiology"
  };

  const todaySchedule = [
    {
      id: 1,
      time: "09:00",
      patient: "John Patient",
      type: "Regular Checkup",
      status: "Completed",
      hasReport: true
    },
    {
      id: 2,
      time: "09:30",
      patient: "Jane Doe",
      type: "Blood Pressure Check",
      status: "In Progress",
      hasReport: false
    },
    {
      id: 3,
      time: "10:00",
      patient: "Mike Johnson",
      type: "Heart Consultation",
      status: "Waiting",
      hasReport: false
    },
    {
      id: 4,
      time: "10:30",
      patient: "Sarah Wilson",
      type: "Health Checkup",
      status: "Scheduled",
      hasReport: false
    }
  ];

  const recentPatients = [
    {
      id: 1,
      name: "John Patient",
      age: 35,
      lastVisit: "2024-01-15",
      diagnosis: "Hypertension Management",
      status: "Regular Checkup",
      hasNewReport: true
    },
    {
      id: 2,
      name: "Jane Doe",
      age: 42,
      lastVisit: "2024-01-14",
      diagnosis: "Blood Pressure",
      status: "Follow-up Required",
      hasNewReport: false
    },
    {
      id: 3,
      name: "Mike Johnson",
      age: 58,
      lastVisit: "2024-01-13",
      diagnosis: "Heart Disease Management",
      status: "Regular Checkup",
      hasNewReport: true
    }
  ];

  const statistics = [
    { label: "Total Patients", value: "1,247" },
    { label: "This Month", value: "89" },
    { label: "AI Reports", value: "156" }
  ];

  const todayStats = [
    { label: "Total Appointments", value: "12", icon: Clock, color: "text-blue-600" },
    { label: "Completed", value: "8", icon: CheckCircle, color: "text-green-600" },
    { label: "Waiting", value: "2", icon: AlertCircle, color: "text-yellow-600" },
    { label: "Scheduled", value: "2", icon: Clock, color: "text-gray-600" }
  ];

  const aiReportsQueue = [
    { patient: "John Patient", type: "Health Checkup", status: "Completed" },
    { patient: "Mike Johnson", type: "Diabetes Consultation", status: "Pending" },
    { patient: "Jane Doe", type: "Blood Pressure Check", status: "Pending" }
  ];

  return (
    <PortalLayout userType="doctor">
      <div className="space-y-6">
        <ProfileHeader
          name={doctorInfo.name}
          title={doctorInfo.title}
          hospital={doctorInfo.hospital}
          department={doctorInfo.department}
          stats={{
            appointments: 4,
            waitingPatients: 2,
            aiReports: 3
          }}
          userType="doctor"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <ScheduleCard
              appointments={todaySchedule}
              title="Today's Schedule"
            />
            <PatientsList
              patients={recentPatients}
              title="Recent Patients"
              userType="doctor"
            />
          </div>

          <div className="space-y-4">
            {/* Today's Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Today's Overview</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {todayStats.map((stat, index) => (
                    <div key={index} className="text-center p-3 bg-muted/50 rounded-lg">
                      <stat.icon className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
                      <p className="text-lg font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI Reports Queue */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>AI Reports Queue</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {aiReportsQueue.map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                    <div>
                      <p className="text-sm font-medium">{report.patient}</p>
                      <p className="text-xs text-muted-foreground">{report.type}</p>
                    </div>
                    <Badge variant={report.status === "Completed" ? "default" : "secondary"} className="text-xs">
                      {report.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <QuickActions userType="doctor" />
            <StatisticsCard
              title="Statistics"
              stats={statistics}
            />
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}