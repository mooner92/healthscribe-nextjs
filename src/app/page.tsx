"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Stethoscope, Shield, MessageSquare, FileText, Calendar } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="h-16 w-16 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-2xl">H</span>
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            HealthScribe
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Secure and Efficient Medical Data Management Platform
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Providing better healthcare services through seamless communication and information sharing between patients and medical staff
          </p>
        </div>

        {/* User Type Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <Link href="/patient">
              <CardHeader className="text-center">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <User className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Patient Portal</CardTitle>
                <CardDescription>
                  Safely manage your medical records and communicate with healthcare providers
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  <span>Integrated Medical Records Management</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Online Appointment Booking</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>Secure Record Sharing</span>
                </div>
                <Button className="w-full mt-4">Start as Patient</Button>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
            <Link href="/doctor">
              <CardHeader className="text-center">
                <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                  <Stethoscope className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-2xl">Healthcare Provider Portal</CardTitle>
                <CardDescription>
                  Efficient AI-powered medical record creation and patient management
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  <span>AI Report Auto-Generation</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <MessageSquare className="h-4 w-4" />
                  <span>Patient Communication Management</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Appointment Schedule Management</span>
                </div>
                <Button variant="outline" className="w-full mt-4">Start as Healthcare Provider</Button>
              </CardContent>
            </Link>
          </Card>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Security & Privacy Protection</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Protect sensitive medical information with the highest level of encryption and access control
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <MessageSquare className="h-12 w-12 text-accent mx-auto mb-4" />
              <CardTitle>Real-time Communication</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Support seamless communication through instant messaging and file sharing between patients and healthcare providers
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <FileText className="h-12 w-12 text-success mx-auto mb-4" />
              <CardTitle>AI-powered Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Support accurate and efficient medical record creation through speech recognition and AI analysis
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
