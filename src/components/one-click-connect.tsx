import React, { useState, useEffect, useCallback } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Phone, Video, MessageSquare, Clock, User, Zap } from 'lucide-react';
import type { Doctor, ConnectionQuality } from '../App';

interface OneClickConnectProps {
  doctors: Doctor[];
  connectionQuality: ConnectionQuality;
  onConnect: (doctor: Doctor, type: 'video' | 'audio' | 'text') => void;
  onBack: () => void;
  isOnline: boolean;
  userLanguage?: 'punjabi' | 'hindi' | 'english';
}

export function OneClickConnect({ doctors, connectionQuality, onConnect, onBack, isOnline, userLanguage = 'punjabi' }: OneClickConnectProps) {
  // Language text helper
  const getText = useCallback((punjabi: string, hindi: string, english: string) => {
    switch (userLanguage) {
      case 'punjabi': return punjabi;
      case 'hindi': return hindi;
      case 'english': return english;
      default: return english;
    }
  }, [userLanguage]);
  const [connecting, setConnecting] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [communicationType, setCommunicationType] = useState<'video' | 'audio' | 'text'>('video');

  // Auto-select communication type based on connection quality
  useEffect(() => {
    switch (connectionQuality.type) {
      case 'excellent':
      case 'good':
        setCommunicationType('video');
        break;
      case 'poor':
        setCommunicationType('audio');
        break;
      case 'offline':
        setCommunicationType('text');
        break;
    }
  }, [connectionQuality]);

  const availableDoctors = doctors.filter(d => d.available);
  const recommendedDoctor = availableDoctors[0]; // Simple logic for demo

  const handleQuickConnect = async () => {
    if (!recommendedDoctor) return;
    
    setConnecting(true);
    setSelectedDoctor(recommendedDoctor);
    
    // Simulate connection process
    setTimeout(() => {
      onConnect(recommendedDoctor, communicationType);
      setConnecting(false);
    }, 2000);
  };

  const getConnectionModeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-5 h-5" />;
      case 'audio': return <Phone className="w-5 h-5" />;
      case 'text': return <MessageSquare className="w-5 h-5" />;
    }
  };

  const getConnectionModeText = (type: string) => {
    switch (type) {
      case 'video': return 'ਵੀਡੀਓ ਕਾਲ';
      case 'audio': return 'ਆਡੀਓ ਕਾਲ';
      case 'text': return 'ਟੈਕਸਟ ਚੈਟ';
    }
  };

  const getQualityRecommendation = () => {
    switch (connectionQuality.type) {
      case 'excellent':
        return { 
          text: 'ਵੀਡੀਓ ਕਾਲ ਦੇ ਲਈ ਬਹੁਤ ਵਧੀਆ', 
          color: 'text-green-600',
          modes: ['video', 'audio', 'text']
        };
      case 'good':
        return { 
          text: 'ਵੀਡੀਓ ਜਾਂ ਆਡੀਓ ਕਾਲ ਕਰ ਸਕਦੇ ਹਨ', 
          color: 'text-blue-600',
          modes: ['video', 'audio', 'text']
        };
      case 'poor':
        return { 
          text: 'ਆਡੀਓ ਕਾਲ ਜਾਂ ਚੈਟ ਬਿਹਤਰ ਹੈ', 
          color: 'text-yellow-600',
          modes: ['audio', 'text']
        };
      case 'offline':
        return { 
          text: 'ਸਿਰਫ਼ ਟੈਕਸਟ ਮੈਸੇਜ ਭੇਜ ਸਕਦੇ ਹਨ', 
          color: 'text-red-600',
          modes: ['text']
        };
    }
  };

  const recommendation = getQualityRecommendation();

  if (connecting) {
    return (
      <div className="min-h-screen p-4 pt-16 medical-bg flex items-center justify-center">
        <Card className="medical-card w-full max-w-md">
          <CardContent className="pt-6 text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4 voice-pulse">
              <Phone className="w-8 h-8 text-blue-600 animate-pulse" />
            </div>
            <h3 className="font-semibold mb-2">ਡਾਕਟਰ ਨਾਲ ਜੁੜ ਰਹੇ ਹਾਂ...</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
              {selectedDoctor?.name} ਨਾਲ {getConnectionModeText(communicationType)}
            </p>
            <div className="animate-pulse">
              <div className="h-2 bg-blue-200 rounded-full mb-2">
                <div className="h-2 bg-blue-600 rounded-full" style={{width: '60%'}}></div>
              </div>
            </div>
            <p className="text-xs text-gray-500">ਕਿਰਪਾ ਕਰਕੇ ਉਡੀਕ ਕਰੋ...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pt-16 medical-bg">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold mb-2">
            {getText(
              'ਇੱਕ ਕਲਿੱਕ ਵਿੱਚ ਡਾਕਟਰ ਨਾਲ ਜੁੜੋ',
              'एक क्लिक में डॉक्टर से जुड़ें',
              'Connect with Doctor in One Click'
            )}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            {getText(
              'ਬਿਨਾਂ ਰਜਿਸਟਰੇਸ਼ਨ, ਤੁਰੰਤ ਸਿਹਤ ਸਲਾਹ ਲਓ',
              'बिना रजिस्ट्रेशन, तुरंत स्वास्थ्य सलाह लें',
              'No registration needed, get instant health advice'
            )}
          </p>
        </div>

        {/* Connection Quality Info */}
        <Card className="medical-card mb-6">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full connection-${connectionQuality.type}`}></div>
              <span className={`text-sm ${recommendation.color}`}>
                {recommendation.text}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Quick Connect Button */}
        <Card className="medical-card mb-6 bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="pt-6">
            <div className="text-center">
              <h3 className="font-semibold mb-2">ਤੁਰੰਤ ਜੁੜੋ</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                ਸਭ ਤੋਂ ਵਧੀਆ ਉਪਲਬਧ ਡਾਕਟਰ ਨਾਲ ਆਪਣੇ ਆਪ ਜੁੜ ਜਾਵੇਗਾ
              </p>
              <Button 
                onClick={handleQuickConnect}
                size="lg"
                className="w-full gap-3 bg-blue-600 hover:bg-blue-700"
                disabled={!recommendedDoctor || !isOnline}
              >
                <Zap className="w-5 h-5" />
                ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਗੱਲ ਕਰੋ
                {getConnectionModeIcon(communicationType)}
              </Button>
              {recommendedDoctor && (
                <p className="text-xs text-gray-500 mt-2">
                  ਜੁੜਨਗੇ: {recommendedDoctor.name}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Communication Modes */}
        <Card className="medical-card mb-6">
          <CardHeader>
            <CardTitle className="text-lg">ਸੰਪਰਕ ਦਾ ਤਰੀਕਾ ਚੁਣੋ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3">
              {recommendation.modes.map((mode) => (
                <Button
                  key={mode}
                  variant={communicationType === mode ? "default" : "outline"}
                  onClick={() => setCommunicationType(mode as any)}
                  className="justify-start gap-3 h-auto p-4"
                  disabled={!recommendation.modes.includes(mode)}
                >
                  {getConnectionModeIcon(mode)}
                  <div className="text-left">
                    <div className="font-medium">{getConnectionModeText(mode)}</div>
                    <div className="text-xs text-gray-500">
                      {mode === 'video' && 'ਡਾਕਟਰ ਨੂੰ ਦੇਖ ਕੇ ਗੱਲ ਕਰੋ'}
                      {mode === 'audio' && 'ਸਿਰਫ਼ ਆਵਾਜ਼ ਵਿੱਚ ਗੱਲ ਕਰੋ'}
                      {mode === 'text' && 'ਲਿਖ ਕੇ ਮੈਸੇਜ ਭੇਜੋ'}
                    </div>
                  </div>
                  {communicationType === mode && (
                    <Badge className="ml-auto">ਚੁਣਿਆ</Badge>
                  )}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Available Doctors */}
        <Card className="medical-card">
          <CardHeader>
            <CardTitle className="text-lg">ਉਪਲਬਧ ਡਾਕਟਰ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {availableDoctors.slice(0, 3).map((doctor, index) => (
                <div key={doctor.id} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{doctor.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{doctor.specialty}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm">
                      <Clock className="w-3 h-3" />
                      <span>{index === 0 ? 'ਤੁਰੰਤ' : `${(index + 1) * 2} ਮਿੰਟ`}</span>
                    </div>
                    {index === 0 && (
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 text-xs">
                        ਸਿਫਾਰਸ਼ੀ
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Voice Assistant Help */}
        <Card className="medical-card mt-6 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-700">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium">🎤 ਪੰਜਾਬੀ ਵੌਇਸ ਅਸਿਸਟੈਂਟ</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  "ਮੈਨੂੰ ਡਾਕਟਰ ਨਾਲ ਗੱਲ ਕਰਨੀ ਹੈ" ਕਹੋ
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {!isOnline && (
          <Card className="medical-card mt-6 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-700">
            <CardContent className="pt-4">
              <p className="text-amber-800 dark:text-amber-300 text-sm">
                ⚠️ ਆਫਲਾਈਨ ਮੋਡ - ਸਿਰਫ਼ ਟੈਕਸਟ ਮੈਸੇਜ ਭੇਜ ਸਕਦੇ ਹਨ ਜੋ ਆਨਲਾਈਨ ਆਉਣ ਤੇ ਭੇਜੇ ਜਾਣਗੇ
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}