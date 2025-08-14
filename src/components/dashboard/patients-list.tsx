"use client";

import { Users, FileText, Share2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface Patient {
  id: number;
  name: string;
  age: number;
  lastVisit: string;
  diagnosis: string;
  status: string;
  image?: string;
  hasNewReport: boolean;
}

interface PatientsListProps {
  patients: Patient[];
  title: string;
  showSearch?: boolean;
  userType: 'doctor' | 'patient';
}

export function PatientsList({ patients, title, showSearch = true, userType }: PatientsListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Users className="h-5 w-5" />
          <span>{title}</span>
        </CardTitle>
        {showSearch && (
          <div className="flex items-center space-x-2">
            <Input
              placeholder="Search patients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-sm"
            />
          </div>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {filteredPatients.map((patient) => (
          <div key={patient.id} className="flex items-center space-x-4 p-4 border rounded-lg">
            <Avatar className="h-12 w-12">
              <AvatarImage src={patient.image} alt={patient.name} />
              <AvatarFallback>{getInitials(patient.name)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h4 className="font-medium">{patient.name}</h4>
              <p className="text-sm text-muted-foreground">
                Age: {patient.age} | Last Visit: {patient.lastVisit}
              </p>
              <p className="text-sm text-muted-foreground">{patient.diagnosis}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">{patient.status}</Badge>
              {patient.hasNewReport && (
                <Badge variant="default">New Report</Badge>
              )}
              {userType === 'doctor' && (
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-1" />
                  View Record
                </Button>
              )}
              {userType === 'patient' && (
                <Button variant="ghost" size="sm">
                  <Share2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
