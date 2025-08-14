import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Stethoscope, Shield, MessageSquare, FileText, Calendar } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState<'patient' | 'doctor' | null>(null);

  const handleUserTypeSelect = (type: 'patient' | 'doctor') => {
    setUserType(type);
    navigate(`/${type}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="h-16 w-16 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-2xl">M</span>
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            MediShare
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            안전하고 효율적인 의료 데이터 관리 플랫폼
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            환자와 의료진 간의 원활한 소통과 정보 공유를 통해 더 나은 의료 서비스를 제공합니다
          </p>
        </div>

        {/* User Type Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => handleUserTypeSelect('patient')}>
            <CardHeader className="text-center">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <User className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">환자 포털</CardTitle>
              <CardDescription>
                내 의료기록을 안전하게 관리하고 의료진과 소통하세요
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <FileText className="h-4 w-4" />
                <span>의료기록 통합 관리</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>온라인 진료 예약</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span>안전한 기록 공유</span>
              </div>
              <Button className="w-full mt-4">환자로 시작하기</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => handleUserTypeSelect('doctor')}>
            <CardHeader className="text-center">
              <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                <Stethoscope className="h-8 w-8 text-accent" />
              </div>
              <CardTitle className="text-2xl">의료진 포털</CardTitle>
              <CardDescription>
                AI 기반 진료 기록 작성과 환자 관리를 효율적으로
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <FileText className="h-4 w-4" />
                <span>AI 리포트 자동 생성</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MessageSquare className="h-4 w-4" />
                <span>환자 소통 관리</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>진료 일정 관리</span>
              </div>
              <Button variant="outline" className="w-full mt-4">의료진으로 시작하기</Button>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <Card className="text-center">
            <CardHeader>
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>보안 & 개인정보 보호</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                최고 수준의 암호화와 접근 제어로 민감한 의료 정보를 안전하게 보호합니다
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <MessageSquare className="h-12 w-12 text-accent mx-auto mb-4" />
              <CardTitle>실시간 소통</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                환자와 의료진 간의 즉시 메시징과 파일 공유로 원활한 소통을 지원합니다
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <FileText className="h-12 w-12 text-success mx-auto mb-4" />
              <CardTitle>AI 기반 분석</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                음성 인식과 AI 분석으로 정확하고 효율적인 진료 기록 작성을 지원합니다
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
