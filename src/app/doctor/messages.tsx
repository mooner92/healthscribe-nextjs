import { useState } from "react";
import { MessageSquare, Paperclip, Send, Share2, Clock, Shield, Phone, Video } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";

export function DoctorMessages() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [messageInput, setMessageInput] = useState("");

  const chatList = [
    {
      id: 1,
      patient: "김민수",
      lastMessage: "혈압약 복용 후 어지러움이 있어요",
      timestamp: "2분 전",
      unreadCount: 2,
      image: "/placeholder.svg",
      isActive: true
    },
    {
      id: 2,
      patient: "이영희",
      lastMessage: "처방전 감사합니다",
      timestamp: "1시간 전",
      unreadCount: 0,
      image: "/placeholder.svg",
      isActive: false
    },
    {
      id: 3,
      patient: "박철수",
      lastMessage: "다음 진료 예약 가능한가요?",
      timestamp: "3시간 전",
      unreadCount: 1,
      image: "/placeholder.svg",
      isActive: true
    }
  ];

  const messages = [
    {
      id: 1,
      sender: "patient",
      content: "안녕하세요, 원장님. 어제 처방받은 혈압약을 먹고 있는데 조금 어지러운 증상이 있어요.",
      timestamp: "오후 2:30",
      type: "text"
    },
    {
      id: 2,
      sender: "doctor",
      content: "안녕하세요 김민수님. 어지러운 증상이 언제부터 시작되었나요? 약을 복용한 직후인가요?",
      timestamp: "오후 2:32",
      type: "text"
    },
    {
      id: 3,
      sender: "patient",
      content: "네, 아침에 약을 먹고 1-2시간 후에 그런 것 같아요. 그리고 갑자기 일어날 때도 어지러워요.",
      timestamp: "오후 2:35",
      type: "text"
    },
    {
      id: 4,
      sender: "doctor",
      content: "기립성 저혈압 증상일 가능성이 있습니다. 혈압약 용량 조절이 필요할 것 같습니다.",
      timestamp: "오후 2:37",
      type: "text"
    },
    {
      id: 5,
      sender: "doctor",
      content: "수정된 처방전을 보내드립니다. 용량을 절반으로 줄였으니 이대로 1주일 복용해보세요.",
      timestamp: "오후 2:38",
      type: "file",
      fileName: "처방전_김민수_0115.pdf"
    }
  ];

  const sharedRecords = [
    {
      id: 1,
      patient: "김민수",
      recordType: "혈액검사 결과",
      sharedDate: "2024-01-15",
      accessType: "읽기 전용",
      status: "활성"
    },
    {
      id: 2,
      patient: "이영희",
      recordType: "심전도 검사",
      sharedDate: "2024-01-14",
      accessType: "편집 가능",
      status: "활성"
    },
    {
      id: 3,
      patient: "박철수",
      recordType: "당뇨 관리 기록",
      sharedDate: "2024-01-13",
      accessType: "읽기 전용",
      status: "만료"
    }
  ];

  return (
    <PortalLayout userType="doctor">
      <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="h-5 w-5" />
            <span>환자 소통 & 기록 공유</span>
          </CardTitle>
          <CardDescription>
            환자와의 메시지 및 의료기록 공유를 관리하세요
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="messages" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="messages">메시지</TabsTrigger>
          <TabsTrigger value="sharing">기록 공유</TabsTrigger>
        </TabsList>

        <TabsContent value="messages">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Chat List */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-lg">환자 대화</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 p-2">
                {chatList.map((chat) => (
                  <div
                    key={chat.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedChat?.id === chat.id ? 'bg-primary/10 border border-primary/20' : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setSelectedChat(chat)}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={chat.image} alt={chat.patient} />
                          <AvatarFallback className="text-sm">{chat.patient.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        {chat.isActive && (
                          <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-success rounded-full border-2 border-background" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium truncate">{chat.patient}</p>
                          {chat.unreadCount > 0 && (
                            <Badge variant="destructive" className="text-xs h-5 w-5 rounded-full p-0 flex items-center justify-center">
                              {chat.unreadCount}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{chat.lastMessage}</p>
                        <p className="text-xs text-muted-foreground">{chat.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Chat Window */}
            <Card className="lg:col-span-3">
              {selectedChat ? (
                <>
                  <CardHeader className="border-b">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={selectedChat.image} alt={selectedChat.patient} />
                          <AvatarFallback>{selectedChat.patient.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-lg">{selectedChat.patient}</CardTitle>
                          <CardDescription>
                            {selectedChat.isActive ? "온라인" : "오프라인"}
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Video className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="p-0">
                    <ScrollArea className="h-96 p-4">
                      <div className="space-y-4">
                        {messages.map((message) => (
                          <div
                            key={message.id}
                            className={`flex ${message.sender === 'doctor' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[70%] rounded-lg p-3 ${
                                message.sender === 'doctor'
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-muted'
                              }`}
                            >
                              {message.type === 'file' ? (
                                <div className="flex items-center space-x-2">
                                  <Paperclip className="h-4 w-4" />
                                  <span className="text-sm">{message.fileName}</span>
                                </div>
                              ) : (
                                <p className="text-sm">{message.content}</p>
                              )}
                              <p
                                className={`text-xs mt-1 ${
                                  message.sender === 'doctor'
                                    ? 'text-primary-foreground/70'
                                    : 'text-muted-foreground'
                                }`}
                              >
                                {message.timestamp}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                    
                    <div className="border-t p-4">
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Paperclip className="h-4 w-4" />
                        </Button>
                        <Input
                          placeholder="메시지를 입력하세요..."
                          value={messageInput}
                          onChange={(e) => setMessageInput(e.target.value)}
                          className="flex-1"
                        />
                        <Button>
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </>
              ) : (
                <CardContent className="flex items-center justify-center h-96">
                  <div className="text-center space-y-2">
                    <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto" />
                    <p className="text-muted-foreground">
                      대화를 시작할 환자를 선택하세요
                    </p>
                  </div>
                </CardContent>
              )}
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sharing">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Share2 className="h-5 w-5" />
                <span>의료기록 공유 관리</span>
              </CardTitle>
              <CardDescription>
                환자와 공유한 의료기록과 접근 권한을 관리하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {sharedRecords.map((record) => (
                <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>{record.patient.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-medium">{record.patient}</h4>
                      <p className="text-sm text-muted-foreground">{record.recordType}</p>
                      <p className="text-xs text-muted-foreground">공유일: {record.sharedDate}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <Badge variant={record.accessType === "편집 가능" ? "default" : "secondary"} className="text-xs">
                        {record.accessType}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        상태: <span className={record.status === "활성" ? "text-success" : "text-muted-foreground"}>
                          {record.status}
                        </span>
                      </p>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Clock className="h-4 w-4 mr-1" />
                        이력
                      </Button>
                      <Button variant="outline" size="sm">
                        <Shield className="h-4 w-4 mr-1" />
                        권한
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="flex justify-center pt-4">
                <Button>
                  <Share2 className="h-4 w-4 mr-2" />
                  새 기록 공유하기
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      </div>
    </PortalLayout>
  );
}