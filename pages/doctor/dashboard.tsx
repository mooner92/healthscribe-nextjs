import { useState } from "react";
import { Calendar, Users, Clock, FileText, TrendingUp, Bell, MessageSquare } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export function DoctorDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const doctorInfo = {
    name: "박진영",
    title: "내과 전문의",
    hospital: "서울대병원",
    department: "내과",
    image: "/placeholder.svg"
  };

  const todaySchedule = [
    {
      id: 1,
      time: "09:00",
      patient: "김민수",
      type: "정기 검진",
      status: "완료",
      hasReport: true
    },
    {
      id: 2,
      time: "09:30",
      patient: "이영희",
      type: "혈압 관리",
      status: "진행중",
      hasReport: false
    },
    {
      id: 3,
      time: "10:00",
      patient: "박철수",
      type: "당뇨 상담",
      status: "대기",
      hasReport: false
    },
    {
      id: 4,
      time: "10:30",
      patient: "최수진",
      type: "건강검진",
      status: "예약",
      hasReport: false
    }
  ];

  const recentPatients = [
    {
      id: 1,
      name: "김민수",
      age: 35,
      lastVisit: "2024-01-15",
      diagnosis: "고혈압, 당뇨 관리",
      status: "정기 관리",
      image: "/placeholder.svg",
      hasNewReport: true
    },
    {
      id: 2,
      name: "이영희",
      age: 42,
      lastVisit: "2024-01-14",
      diagnosis: "혈압 관리",
      status: "치료 중",
      image: "/placeholder.svg",
      hasNewReport: false
    },
    {
      id: 3,
      name: "박철수",
      age: 58,
      lastVisit: "2024-01-13",
      diagnosis: "당뇨병 관리",
      status: "정기 관리",
      image: "/placeholder.svg",
      hasNewReport: true
    }
  ];

  const filteredPatients = recentPatients.filter(patient =>
    patient.name.includes(searchQuery)
  );

  return (
    <PortalLayout userType="doctor">
      <div className="space-y-6">
      {/* Doctor Profile Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={doctorInfo.image} alt={doctorInfo.name} />
              <AvatarFallback className="text-lg">박진</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <CardTitle className="text-xl">{doctorInfo.name} {doctorInfo.title}</CardTitle>
              <CardDescription>
                {doctorInfo.hospital} • {doctorInfo.department}
              </CardDescription>
              <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                <span>오늘 진료: 4건</span>
                <span>대기 환자: 2명</span>
                <span>AI 리포트: 3건 대기</span>
              </div>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                일정 관리
              </Button>
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4 mr-2" />
                알림
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>오늘 진료 일정</span>
              </CardTitle>
              <CardDescription>
                {new Date().toLocaleDateString('ko-KR', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric',
                  weekday: 'long'
                })}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {todaySchedule.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <p className="font-medium">{appointment.time}</p>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{appointment.patient}</h4>
                      <p className="text-sm text-muted-foreground">{appointment.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={
                      appointment.status === "완료" ? "default" :
                      appointment.status === "진행중" ? "default" :
                      appointment.status === "대기" ? "secondary" : "outline"
                    }>
                      {appointment.status}
                    </Badge>
                    {appointment.hasReport && (
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-1" />
                        리포트
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <MessageSquare className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Patient Search & List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>환자 검색 & 관리</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Input
                  placeholder="환자명, ID로 검색"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <div className="space-y-3">
                {filteredPatients.map((patient) => (
                  <div key={patient.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={patient.image} alt={patient.name} />
                        <AvatarFallback>{patient.name.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium">{patient.name}</h4>
                          <span className="text-sm text-muted-foreground">({patient.age}세)</span>
                          {patient.hasNewReport && (
                            <Badge variant="destructive" className="text-xs">New</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{patient.diagnosis}</p>
                        <p className="text-xs text-muted-foreground">마지막 진료: {patient.lastVisit}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline" className="text-xs">
                        {patient.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-1" />
                        기록
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>오늘 현황</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-primary/10 rounded-lg">
                  <p className="text-2xl font-bold text-primary">12</p>
                  <p className="text-xs text-muted-foreground">총 진료</p>
                </div>
                <div className="text-center p-3 bg-success/10 rounded-lg">
                  <p className="text-2xl font-bold text-success">8</p>
                  <p className="text-xs text-muted-foreground">완료</p>
                </div>
                <div className="text-center p-3 bg-warning/10 rounded-lg">
                  <p className="text-2xl font-bold text-warning">2</p>
                  <p className="text-xs text-muted-foreground">대기중</p>
                </div>
                <div className="text-center p-3 bg-accent/10 rounded-lg">
                  <p className="text-2xl font-bold text-accent">2</p>
                  <p className="text-xs text-muted-foreground">예정</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Reports Queue */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">AI 리포트 대기</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-muted rounded">
                  <span className="text-sm">김민수 - 건강검진</span>
                  <Badge variant="default" className="text-xs">완료</Badge>
                </div>
                <div className="flex items-center justify-between p-2 bg-muted rounded">
                  <span className="text-sm">박철수 - 당뇨상담</span>
                  <Badge variant="secondary" className="text-xs">대기</Badge>
                </div>
                <div className="flex items-center justify-between p-2 bg-muted rounded">
                  <span className="text-sm">이영희 - 혈압체크</span>
                  <Badge variant="secondary" className="text-xs">대기</Badge>
                </div>
              </div>
              <Button className="w-full" size="sm">
                <FileText className="h-4 w-4 mr-2" />
                AI 리포트 작성하기
              </Button>
            </CardContent>
          </Card>

          {/* Todo List */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">오늘 할 일</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2 text-sm">
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span>김민수 혈액검사 결과 확인</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span className="line-through text-muted-foreground">이영희 처방전 발급</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span>박철수 당뇨 교육 자료 전달</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span>월간 진료 보고서 작성</span>
                </label>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      </div>
    </PortalLayout>
  );
}