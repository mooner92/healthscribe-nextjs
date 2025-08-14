import { useState } from "react";
import { Share2, QrCode, Link, Shield, Eye, Clock, Download, CheckCircle } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function PatientSharing() {
  const [selectedRecords, setSelectedRecords] = useState<number[]>([]);
  
  const medicalRecords = [
    {
      id: 1,
      type: "진료 기록",
      date: "2024-01-15",
      doctor: "박진영 원장",
      hospital: "서울대병원",
      diagnosis: "정기 건강검진",
      status: "완료"
    },
    {
      id: 2,
      type: "검사 결과",
      date: "2024-01-10",
      doctor: "이수진 과장",
      hospital: "강남세브란스",
      diagnosis: "혈액검사, 소변검사",
      status: "완료"
    },
    {
      id: 3,
      type: "처방전",
      date: "2024-01-05",
      doctor: "김준호 원장",
      hospital: "삼성서울병원",
      diagnosis: "고혈압 치료약",
      status: "완료"
    },
    {
      id: 4,
      type: "AI 보고서",
      date: "2024-01-15",
      doctor: "박진영 원장",
      hospital: "서울대병원",
      diagnosis: "종합 건강 분석 리포트",
      status: "완료"
    }
  ];

  const shareHistory = [
    {
      id: 1,
      sharedWith: "박진영 원장",
      hospital: "서울대병원",
      accessType: "영구 접근",
      shareDate: "2024-01-15",
      lastAccessed: "2024-01-15 14:30",
      recordsCount: 3
    },
    {
      id: 2,
      sharedWith: "응급실",
      hospital: "강남세브란스",
      accessType: "임시 접근",
      shareDate: "2024-01-10",
      lastAccessed: "2024-01-10 22:15",
      recordsCount: 2,
      expired: true
    }
  ];

  const handleRecordSelect = (recordId: number) => {
    setSelectedRecords(prev => 
      prev.includes(recordId) 
        ? prev.filter(id => id !== recordId)
        : [...prev, recordId]
    );
  };

  return (
    <PortalLayout userType="patient">
      <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Share2 className="h-5 w-5" />
            <span>의료기록 공유 관리</span>
          </CardTitle>
          <CardDescription>
            의료진과 안전하게 기록을 공유하고 접근 권한을 관리하세요
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Medical Records Selection */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">공유할 의료기록 선택</CardTitle>
              <CardDescription>
                공유하고 싶은 의료기록을 선택하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {medicalRecords.map((record) => (
                <div key={record.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                  <Checkbox
                    id={`record-${record.id}`}
                    checked={selectedRecords.includes(record.id)}
                    onCheckedChange={() => handleRecordSelect(record.id)}
                  />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <Label htmlFor={`record-${record.id}`} className="font-medium cursor-pointer">
                        {record.type}
                      </Label>
                      <Badge variant="outline" className="text-xs">
                        {record.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{record.diagnosis}</p>
                    <p className="text-xs text-muted-foreground">
                      {record.date} • {record.doctor} • {record.hospital}
                    </p>
                  </div>
                </div>
              ))}
              
              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground mb-3">
                  선택된 기록: {selectedRecords.length}개
                </p>
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedRecords(medicalRecords.map(r => r.id))}
                  >
                    전체 선택
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedRecords([])}
                  >
                    선택 해제
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Share Options */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">공유 방식 선택</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Permanent Access */}
              <div className="space-y-3">
                <h4 className="font-medium flex items-center space-x-2">
                  <Shield className="h-4 w-4" />
                  <span>특정 의료진에게 영구 접근 허용</span>
                </h4>
                <div className="space-y-2">
                  <Input placeholder="의사명 또는 병원명 검색" />
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="접근 범위 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">모든 기록</SelectItem>
                      <SelectItem value="selected">선택된 기록만</SelectItem>
                      <SelectItem value="recent">최근 6개월</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button className="w-full" disabled={selectedRecords.length === 0}>
                    영구 접근 권한 부여
                  </Button>
                </div>
              </div>

              {/* Temporary Access */}
              <div className="space-y-3">
                <h4 className="font-medium flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>임시 접근 링크 생성</span>
                </h4>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="유효 기간" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1h">1시간</SelectItem>
                      <SelectItem value="24h">24시간</SelectItem>
                      <SelectItem value="7d">7일</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <div className="flex space-x-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="flex-1" disabled={selectedRecords.length === 0}>
                          <Link className="h-4 w-4 mr-2" />
                          링크 생성
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>임시 접근 링크</DialogTitle>
                          <DialogDescription>
                            이 링크를 통해 선택된 의료기록에 임시로 접근할 수 있습니다.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="p-3 bg-muted rounded-lg">
                            <p className="text-sm font-mono break-all">
                              https://medishare.app/temp/abc123def456
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" className="flex-1">
                              링크 복사
                            </Button>
                            <Button variant="outline" className="flex-1">
                              카카오톡 공유
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="flex-1" disabled={selectedRecords.length === 0}>
                          <QrCode className="h-4 w-4 mr-2" />
                          QR 코드
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>QR 코드로 공유</DialogTitle>
                          <DialogDescription>
                            QR 코드를 스캔하여 의료기록에 접근할 수 있습니다.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-col items-center space-y-4">
                          <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                            <QrCode className="h-24 w-24 text-muted-foreground" />
                          </div>
                          <Button>
                            <Download className="h-4 w-4 mr-2" />
                            QR 코드 저장
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Share History & Access Log */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5" />
                <span>공유 이력 & 접근 로그</span>
              </CardTitle>
              <CardDescription>
                누가 언제 내 의료기록을 확인했는지 추적하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {shareHistory.map((share) => (
                <div key={share.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{share.sharedWith}</h4>
                      <p className="text-sm text-muted-foreground">{share.hospital}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant={share.expired ? "secondary" : "default"}>
                        {share.accessType}
                      </Badge>
                      {share.expired && (
                        <Badge variant="outline" className="text-xs">만료됨</Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">공유 날짜</p>
                      <p>{share.shareDate}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">마지막 접근</p>
                      <p>{share.lastAccessed}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm text-muted-foreground">
                      공유된 기록: {share.recordsCount}개
                    </span>
                    <div className="flex space-x-2">
                      {!share.expired && (
                        <Switch />
                      )}
                      <Button variant="outline" size="sm">
                        상세보기
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">빠른 작업</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <CheckCircle className="h-4 w-4 mr-2" />
                모든 임시 접근 취소
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                접근 로그 다운로드
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Shield className="h-4 w-4 mr-2" />
                개인정보 보호 설정
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      </div>
    </PortalLayout>
  );
}