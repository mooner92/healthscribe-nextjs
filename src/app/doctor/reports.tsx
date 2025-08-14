import { useState } from "react";
import { Mic, MicOff, FileText, Save, Send, Eye, Settings, Play, Pause } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function DoctorReports() {
  const [isRecording, setIsRecording] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [transcribedText, setTranscribedText] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");

  const waitingPatients = [
    {
      id: 1,
      name: "김민수",
      age: 35,
      appointmentTime: "09:00",
      type: "정기 검진",
      status: "대기",
      image: "/placeholder.svg",
      lastVisit: "2023-12-15"
    },
    {
      id: 2,
      name: "이영희",
      age: 42,
      appointmentTime: "09:30",
      type: "혈압 관리",
      status: "진행중",
      image: "/placeholder.svg",
      lastVisit: "2024-01-05"
    },
    {
      id: 3,
      name: "박철수",
      age: 58,
      appointmentTime: "10:00",
      type: "당뇨 상담",
      status: "대기",
      image: "/placeholder.svg",
      lastVisit: "2024-01-10"
    }
  ];

  const reportTemplates = [
    { id: "general", name: "일반 진료 기록" },
    { id: "checkup", name: "건강 검진" },
    { id: "followup", name: "경과 관찰" },
    { id: "prescription", name: "처방전 발급" },
    { id: "custom", name: "커스텀 템플릿" }
  ];

  const sampleTranscription = `환자: 요즘 혈압약을 먹고 있는데 가끔 어지러운 증상이 있어요.

의사: 언제부터 어지러운 증상이 시작되었나요? 약을 먹고 난 후인가요?

환자: 네, 약을 먹고 1-2시간 후에 가끔 그런 것 같아요. 그리고 아침에 일어날 때도 조금 어지러워요.

의사: 현재 복용 중인 혈압약의 용량을 확인해보겠습니다. 혈압 측정 결과 130/85로 조금 높은 편이네요. 어지러운 증상은 혈압약의 부작용일 수 있습니다.`;

  const aiGeneratedReport = `【진료 기록】
환자명: 김민수 (35세, 남성)
진료일: 2024년 1월 15일
주요 증상: 혈압약 복용 후 어지러움 증상

【현재 상태】
- 혈압: 130/85 mmHg (경도 고혈압)
- 복용 약물: ACE 억제제 (10mg, 1일 1회)
- 부작용: 기립성 어지러움 증상 호소

【진단 및 계획】
1. 혈압약 용량 조절 검토 필요
2. 기립성 저혈압 가능성 고려
3. 2주 후 재방문하여 혈압 및 증상 경과 관찰

【처방】
- 기존 ACE 억제제 용량 50% 감량
- 충분한 수분 섭취 권장
- 급격한 자세 변화 피하도록 교육

【다음 진료】
2024년 1월 29일 오전 9시 예약`;

  return (
    <PortalLayout userType="doctor">
      <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>AI 리포트 작성 시스템</span>
          </CardTitle>
          <CardDescription>
            음성 녹음과 AI를 활용하여 진료 기록을 자동으로 생성하고 관리하세요
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Patient List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">대기 환자</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {waitingPatients.map((patient) => (
              <div
                key={patient.id}
                className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                  selectedPatient?.id === patient.id ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                }`}
                onClick={() => setSelectedPatient(patient)}
              >
                <div className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={patient.image} alt={patient.name} />
                    <AvatarFallback className="text-xs">{patient.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{patient.name}</p>
                    <p className="text-xs text-muted-foreground">{patient.appointmentTime}</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{patient.type}</span>
                  <Badge variant={patient.status === "진행중" ? "default" : "secondary"} className="text-xs">
                    {patient.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {selectedPatient ? (
            <>
              {/* Patient Info */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={selectedPatient.image} alt={selectedPatient.name} />
                        <AvatarFallback>{selectedPatient.name.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle>{selectedPatient.name} ({selectedPatient.age}세)</CardTitle>
                        <CardDescription>
                          {selectedPatient.type} • 마지막 방문: {selectedPatient.lastVisit}
                        </CardDescription>
                      </div>
                    </div>
                    <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="리포트 템플릿 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        {reportTemplates.map((template) => (
                          <SelectItem key={template.id} value={template.id}>
                            {template.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
              </Card>

              {/* Recording & Transcription */}
              <Tabs defaultValue="recording" className="space-y-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="recording">음성 녹음 & 전사</TabsTrigger>
                  <TabsTrigger value="report">AI 리포트 생성</TabsTrigger>
                </TabsList>

                <TabsContent value="recording" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>진료 상담 녹음</span>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant={isRecording ? "destructive" : "default"}
                            onClick={() => setIsRecording(!isRecording)}
                            className="flex items-center space-x-2"
                          >
                            {isRecording ? (
                              <>
                                <MicOff className="h-4 w-4" />
                                <span>녹음 중지</span>
                              </>
                            ) : (
                              <>
                                <Mic className="h-4 w-4" />
                                <span>녹음 시작</span>
                              </>
                            )}
                          </Button>
                          <Button variant="outline" size="sm">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {isRecording && (
                        <div className="flex items-center justify-center p-8 bg-destructive/10 rounded-lg">
                          <div className="text-center space-y-2">
                            <div className="h-16 w-16 rounded-full bg-destructive/20 flex items-center justify-center mx-auto animate-pulse">
                              <Mic className="h-8 w-8 text-destructive" />
                            </div>
                            <p className="text-destructive font-medium">녹음 중...</p>
                            <p className="text-sm text-muted-foreground">00:02:34</p>
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">실시간 음성 전사</h4>
                          <Button variant="outline" size="sm">
                            <Play className="h-4 w-4 mr-1" />
                            재생
                          </Button>
                        </div>
                        <Textarea
                          placeholder="음성이 자동으로 텍스트로 변환됩니다..."
                          value={isRecording ? sampleTranscription : transcribedText}
                          onChange={(e) => setTranscribedText(e.target.value)}
                          className="min-h-[200px]"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="report" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>AI 생성 리포트</span>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            미리보기
                          </Button>
                          <Button variant="outline" size="sm">
                            <Save className="h-4 w-4 mr-1" />
                            임시저장
                          </Button>
                          <Button>
                            <Send className="h-4 w-4 mr-1" />
                            환자에게 전송
                          </Button>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <Card className="p-4">
                          <h4 className="font-medium mb-2">원본 대화</h4>
                          <div className="text-sm text-muted-foreground bg-muted p-3 rounded max-h-64 overflow-y-auto">
                            {sampleTranscription}
                          </div>
                        </Card>
                        
                        <Card className="p-4">
                          <h4 className="font-medium mb-2">AI 생성 리포트</h4>
                          <Textarea
                            value={aiGeneratedReport}
                            className="min-h-64 text-sm"
                            placeholder="AI가 자동으로 리포트를 생성합니다..."
                          />
                        </Card>
                      </div>
                      
                      <div className="flex justify-center">
                        <Button className="w-full max-w-md">
                          <FileText className="h-4 w-4 mr-2" />
                          AI 리포트 생성하기
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-64">
                <div className="text-center space-y-2">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground">
                    왼쪽에서 환자를 선택하여 진료 기록을 작성하세요
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      </div>
    </PortalLayout>
  );
}