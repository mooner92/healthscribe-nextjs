import { useState } from "react";
import { Search, Filter, Star, MapPin, Clock, Video, Phone, Calendar } from "lucide-react";
import { PortalLayout } from "@/components/layout/portal-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function PatientSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const doctors = [
    {
      id: 1,
      name: "박진영",
      title: "내과 전문의",
      hospital: "서울대병원",
      rating: 4.8,
      reviews: 156,
      experience: "15년",
      location: "강남구",
      availableToday: true,
      onlineConsult: true,
      image: "/placeholder.svg",
      fee: "50,000원",
      nextAvailable: "오늘 14:00",
      specialties: ["당뇨", "고혈압", "건강검진"]
    },
    {
      id: 2,
      name: "이수진",
      title: "심장내과 전문의",
      hospital: "강남세브란스",
      rating: 4.9,
      reviews: 89,
      experience: "12년",
      location: "서초구",
      availableToday: false,
      onlineConsult: true,
      image: "/placeholder.svg",
      fee: "80,000원",
      nextAvailable: "내일 10:00",
      specialties: ["심장질환", "부정맥", "고혈압"]
    },
    {
      id: 3,
      name: "김준호",
      title: "정형외과 전문의",
      hospital: "삼성서울병원",
      rating: 4.7,
      reviews: 203,
      experience: "18년",
      location: "강남구",
      availableToday: true,
      onlineConsult: false,
      image: "/placeholder.svg",
      fee: "60,000원",
      nextAvailable: "오늘 16:30",
      specialties: ["관절", "척추", "스포츠의학"]
    }
  ];

  const filteredDoctors = doctors.filter(doctor => 
    doctor.name.includes(searchQuery) || 
    doctor.specialties.some(specialty => specialty.includes(searchQuery))
  );

  return (
    <PortalLayout userType="patient">
      <div className="space-y-6">
      {/* Search Header */}
      <Card>
        <CardHeader>
          <CardTitle>의사 검색 & 예약</CardTitle>
          <CardDescription>원하는 전문의를 찾아 온라인으로 예약하세요</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="의사명, 병원명, 진료과목으로 검색"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="진료과목" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="internal">내과</SelectItem>
                <SelectItem value="cardiology">심장내과</SelectItem>
                <SelectItem value="orthopedics">정형외과</SelectItem>
                <SelectItem value="dermatology">피부과</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              필터
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Doctor List */}
      <div className="space-y-4">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={doctor.image} alt={doctor.name} />
                  <AvatarFallback>{doctor.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{doctor.name} {doctor.title}</h3>
                      <p className="text-muted-foreground">{doctor.hospital}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">{doctor.fee}</p>
                      <p className="text-sm text-muted-foreground">진료비</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{doctor.rating}</span>
                      <span>({doctor.reviews})</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{doctor.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>경력 {doctor.experience}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    {doctor.specialties.map((specialty) => (
                      <Badge key={specialty} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                    {doctor.onlineConsult && (
                      <Badge variant="outline" className="text-xs flex items-center space-x-1">
                        <Video className="h-3 w-3" />
                        <span>온라인 상담</span>
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <Clock className="h-4 w-4" />
                      <span>다음 예약 가능: {doctor.nextAvailable}</span>
                      {doctor.availableToday && (
                        <Badge variant="default" className="text-xs">오늘 예약 가능</Badge>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Phone className="h-4 w-4 mr-1" />
                            메시지
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>{doctor.name} 선생님께 메시지</DialogTitle>
                            <DialogDescription>
                              진료 전 궁금한 사항을 문의하세요.
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <textarea
                              className="w-full p-3 border rounded-md resize-none"
                              rows={4}
                              placeholder="문의사항을 입력하세요..."
                            />
                            <Button className="w-full">메시지 전송</Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button>
                            <Calendar className="h-4 w-4 mr-1" />
                            예약하기
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>{doctor.name} 선생님 예약</DialogTitle>
                            <DialogDescription>
                              원하는 날짜와 시간을 선택하세요.
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-4">
                            <div className="grid grid-cols-7 gap-2 text-center text-sm">
                              {['일', '월', '화', '수', '목', '금', '토'].map((day) => (
                                <div key={day} className="p-2 font-medium text-muted-foreground">
                                  {day}
                                </div>
                              ))}
                              {Array.from({ length: 14 }, (_, i) => i + 15).map((date) => (
                                <Button
                                  key={date}
                                  variant={date === 15 ? "default" : "ghost"}
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                >
                                  {date}
                                </Button>
                              ))}
                            </div>
                            
                            <div className="space-y-2">
                              <h4 className="text-sm font-medium">예약 가능 시간</h4>
                              <div className="grid grid-cols-3 gap-2">
                                {['14:00', '14:30', '15:00', '15:30', '16:00', '16:30'].map((time) => (
                                  <Button key={time} variant="outline" size="sm">
                                    {time}
                                  </Button>
                                ))}
                              </div>
                            </div>
                            
                            <Button className="w-full">예약 확정</Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      </div>
    </PortalLayout>
  );
}