"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { User, Stethoscope, Home } from "lucide-react";

interface NavigationProps {
  className?: string;
  userType: 'patient' | 'doctor';
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Navigation({ className, userType, currentPath, onNavigate }: NavigationProps) {
  const patientLinks = [
    { path: '/patient', label: 'Dashboard', icon: Home },
    { path: '/patient/search', label: 'Find Doctor', icon: Stethoscope },
    { path: '/patient/sharing', label: 'Share Records', icon: User },
  ];

  const doctorLinks = [
    { path: '/doctor', label: 'Dashboard', icon: Home },
    { path: '/doctor/reports', label: 'AI Reports', icon: Stethoscope },
    { path: '/doctor/messages', label: 'Messages', icon: User },
  ];

  const links = userType === 'patient' ? patientLinks : doctorLinks;

  return (
    <nav className={cn("flex space-x-1 p-1 bg-secondary rounded-lg", className)}>
      {links.map(({ path, label, icon: Icon }) => (
        <Button
          key={path}
          variant={currentPath === path ? "default" : "ghost"}
          size="sm"
          onClick={() => onNavigate(path)}
          className="flex items-center space-x-2"
        >
          <Icon className="h-4 w-4" />
          <span className="hidden sm:inline">{label}</span>
        </Button>
      ))}
    </nav>
  );
}