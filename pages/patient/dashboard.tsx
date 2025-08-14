import { useState } from "react";
import { Calendar, Download, Share2, Shield, TrendingUp, FileText, Pill, Heart } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export function PatientDashboard() {
  const [healthData] = useState({
    profile: {
      name: "김민수",
      age: 35,
      healthId: "ABHA-1234-5678",
      phone: "010-1234-5678",
      image: "/placeholder.svg"
    },
    recentRecords: [
      {
        id: 1,
        date: "2024-01-15",
        doctor: "박진영 원장",
        hospital: "서울대병원",
        type: "정기 검진",
        status: "완료",
        hasReport: true
      },
      {
        id: 2,
        date: "2024-01-10",
        doctor: "이수진 과장",
        hospital: "강남세브란스",
        type: "혈액 검사",
        status: "결과 대기",
        hasReport: false
      }
    ],
    healthStats: {
      weight: { value: 72, trend: "+0.5kg", change: "up" },
      bloodPressure: { value: "120/80", trend: "정상", change: "stable" },
      lastCheckup: "2024-01-15"
    }
  });

  return (
    <PortalLayout userType="patient">
      <div className="space-y-6">
      {/* Profile Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={healthData.profile.image} alt={healthData.profile.name} />
              <AvatarFallback className="text-lg">김민</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <CardTitle className="text-xl">{healthData.profile.name}</CardTitle>
              <CardDescription>
                나이: {healthData.profile.age}세 | 연락처: {healthData.profile.phone}
              </CardDescription>
              <div className="flex items-center space-x-2 mt-2">
                <Badge variant="outline" className="text-xs">
                  HealthID: {healthData.profile.healthId}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Records */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>최근 진료 기록</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {healthData.recentRecords.map((record) => (
                <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-medium">{record.type}</h4>
                      <Badge variant={record.status === "완료" ? "default" : "secondary"}>
                        {record.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{record.doctor} • {record.hospital}</p>
                    <p className="text-sm text-muted-foreground">{record.date}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {record.hasReport && (
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-1" />
                        AI 보고서
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Health Calendar */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>건강 이력 캘린더</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-2 text-center text-sm">
                {['일', '월', '화', '수', '목', '금', '토'].map((day) => (
                  <div key={day} className="p-2 font-medium text-muted-foreground">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 31 }, (_, i) => i + 1).map((date) => (
                  <div
                    key={date}
                    className={`p-2 rounded hover:bg-muted cursor-pointer ${
                      date === 15 ? 'bg-primary text-primary-foreground' : ''
                    } ${date === 10 ? 'bg-warning/20 text-warning-foreground' : ''}`}
                  >
                    {date}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Health Stats Sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>건강 지표</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">체중</span>
                  <span className="text-sm">{healthData.healthStats.weight.value}kg</span>
                </div>
                <Progress value={75} className="h-2" />
                <p className="text-xs text-muted-foreground">{healthData.healthStats.weight.trend}</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">혈압</span>
                  <span className="text-sm">{healthData.healthStats.bloodPressure.value}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Heart className="h-4 w-4 text-success" />
                  <span className="text-sm text-success">{healthData.healthStats.bloodPressure.trend}</span>
                </div>
              </div>

              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground">
                  마지막 검진: {healthData.healthStats.lastCheckup}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Pill className="h-5 w-5" />
                <span>복용 중인 약물</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">고혈압약</span>
                  <Badge variant="outline" className="text-xs">매일</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">비타민 D</span>
                  <Badge variant="outline" className="text-xs">주 3회</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center">
        <Button className="flex items-center space-x-2">
          <Download className="h-4 w-4" />
          <span>의료정보 다운로드</span>
        </Button>
        <Button variant="outline" className="flex items-center space-x-2">
          <Share2 className="h-4 w-4" />
          <span>다른 병원 공유</span>
        </Button>
        <Button variant="outline" className="flex items-center space-x-2">
          <Shield className="h-4 w-4" />
          <span>임시 접근권한 설정</span>
        </Button>
      </div>
      </div>
    </PortalLayout>
  );
}