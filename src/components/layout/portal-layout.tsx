"use client";

import { useRouter, usePathname } from "next/navigation";
import { Header } from "./header";
import { Navigation } from "@/components/ui/navigation";

interface PortalLayoutProps {
  children: React.ReactNode;
  userType: 'patient' | 'doctor';
}

export function PortalLayout({ children, userType }: PortalLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleNavigate = (path: string) => {
    router.push(path);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        userType={userType} 
        userName={userType === 'patient' ? "김민수" : "박진영 원장"} 
      />
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-center mb-6">
          <Navigation
            userType={userType}
            currentPath={pathname}
            onNavigate={handleNavigate}
          />
        </div>
        
        <main>
          {children}
        </main>
      </div>
    </div>
  );
}