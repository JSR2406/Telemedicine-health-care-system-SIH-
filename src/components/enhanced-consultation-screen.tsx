import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { 
  ArrowLeft, 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff, 
  MessageCircle, 
  Send, 
  Camera,
  Settings,
  Users,
  Clock,
  Wifi,
  WifiOff,
  FileText,
  Star
} from 'lucide-react';
import { BackendStatusDot } from './backend-status-indicator';
import { Doctor, Prescription, ConnectionQuality } from '../App';

// Safe hook import with fallback
const useWebSocketSafe = () => {
  try {
    const { useWebSocket } = require('../hooks/useBackendIntegration');
    return useWebSocket();
  } catch (error) {
    return {
      connectionStatus: 'disconnected',
      addEventListener: () => {},
      removeEventListener: () => {},
      sendMessage: () => {}
    };
  }
};

interface EnhancedConsultationScreenProps {
  doctor: Doctor;
  symptoms: string;
  onComplete: (prescription: Prescription) => void;
  onBack: () => void;
  isOnline: boolean;
  userLanguage?: 'punjabi' | 'hindi' | 'english';
  connectionQuality?: ConnectionQuality;
}

type ConsultationMode = 'connecting' | 'video' | 'audio' | 'text' | 'ended';
type CallQuality = 'excellent' | 'good' | 'poor' | 'failed';

export function EnhancedConsultationScreen({ 
  doctor, 
  symptoms, 
  onComplete, 
  onBack, 
  isOnline,
  userLanguage = 'punjabi',
  connectionQuality 
}: EnhancedConsultationScreenProps) {
  const [mode, setMode] = useState<ConsultationMode>('connecting');
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [callQuality, setCallQuality] = useState<CallQuality>('good');
  const [consultationTime, setConsultationTime] = useState(0);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Array<{
    id: string;
    sender: 'patient' | 'doctor';
    text: string;
    timestamp: Date;
    translated?: string;
  }>>([]);
  const [isTyping, setIsTyping] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<NodeJS.Timeout>();

  const { connectionStatus, addEventListener, removeEventListener, sendMessage } = useWebSocketSafe();

  const getText = (punjabi: string, hindi: string, english: string) => {
    switch (userLanguage) {
      case 'punjabi': return punjabi;
      case 'hindi': return hindi;
      case 'english': return english;
    }
  };

  // Initialize consultation
  useEffect(() => {
    const initializeConsultation = async () => {
      // Determine best consultation mode based on connection
      const bestMode = determineBestMode();
      
      // Simulate connection establishment
      setTimeout(() => {
        setMode(bestMode);
        if (bestMode === 'video' || bestMode === 'audio') {
          startTimer();
        }
        
        // Add welcome message from doctor
        addMessage('doctor', getText(
          `ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਡਾ. ${doctor.name} ਹਾਂ। ਤੁਸੀਂ ਕਿਵੇਂ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ?`,
          `नमस्ते! मैं डॉ. ${doctor.name} हूं। आप कैसा महसूस कर रहे हैं?`,
          `Hello! I'm Dr. ${doctor.name}. How are you feeling?`
        ));
      }, 2000);
    };

    initializeConsultation();

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  // WebSocket event listeners
  useEffect(() => {
    const handleMessage = (data: any) => {
      if (data.type === 'consultation_message') {
        addMessage('doctor', data.text, data.translated);
      } else if (data.type === 'consultation_ended') {
        handleConsultationEnd(data.prescription);
      } else if (data.type === 'typing_indicator') {
        setIsTyping(data.isTyping);
      }
    };

    addEventListener('consultation_message', handleMessage);
    addEventListener('consultation_ended', handleMessage);
    addEventListener('typing_indicator', handleMessage);

    return () => {
      removeEventListener('consultation_message', handleMessage);
      removeEventListener('consultation_ended', handleMessage);
      removeEventListener('typing_indicator', handleMessage);
    };
  }, [addEventListener, removeEventListener]);

  const determineBestMode = (): ConsultationMode => {
    if (!isOnline) return 'text';
    
    const quality = connectionQuality?.type || 'good';
    
    switch (quality) {
      case 'excellent':
      case 'good':
        return 'video';
      case 'poor':
        return 'audio';
      default:
        return 'text';
    }
  };

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setConsultationTime(prev => prev + 1);
    }, 1000);
  };

  const addMessage = (sender: 'patient' | 'doctor', text: string, translated?: string) => {
    const newMessage = {
      id: Date.now().toString(),
      sender,
      text,
      timestamp: new Date(),
      translated
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const sendChatMessage = () => {
    if (message.trim()) {
      addMessage('patient', message);
      
      // Send to backend
      sendMessage('consultation_message', {
        text: message,
        auto_translate: true,
        consultation_id: 'current_consultation'
      });

      setMessage('');

      // Simulate doctor response for demo
      if (mode === 'text') {
        setTimeout(() => {
          const responses = [
            getText(
              'ਮੈਂ ਸਮਝ ਗਿਆ। ਹੋਰ ਦੱਸੋ।',
              'मैं समझ गया। और बताएं।',
              'I understand. Tell me more.'
            ),
            getText(
              'ਇਹ ਲੱਛਣ ਕਦੋਂ ਸ਼ੁਰੂ ਹੋਏ?',
              'ये लक्षण कब शुरू हुए?',
              'When did these symptoms start?'
            ),
            getText(
              'ਕੋਈ ਦਵਾਈ ਲਈ ਜਾ ਰਹੇ ਹੋ?',
              'कोई दवाई ले रहे हैं?',
              'Are you taking any medication?'
            )
          ];
          const randomResponse = responses[Math.floor(Math.random() * responses.length)];
          addMessage('doctor', randomResponse);
        }, 1500);
      }
    }
  };

  const toggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled);
    // In real implementation, toggle local video stream
  };

  const toggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
    // In real implementation, toggle local audio stream
  };

  const switchToAudio = () => {
    setMode('audio');
    setIsVideoEnabled(false);
    // In real implementation, stop video streams but keep audio
  };

  const switchToText = () => {
    setMode('text');
    setIsVideoEnabled(false);
    setIsAudioEnabled(false);
    // In real implementation, end audio/video and switch to text
  };

  const endConsultation = () => {
    setMode('ended');
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    // Generate mock prescription
    const prescription: Prescription = {
      id: 'pres_' + Math.random().toString(36).substr(2, 9),
      doctorName: doctor.name,
      date: new Date().toLocaleDateString(),
      diagnosis: getText(
        'ਆਮ ਜ਼ੁਕਾਮ ਅਤੇ ਬੁਖਾਰ',
        'सामान्य सर्दी और बुखार',
        'Common cold and fever'
      ),
      medicines: [
        {
          name: 'Paracetamol 500mg',
          dosage: '1 tablet',
          duration: '3 days',
          instructions: getText(
            'ਦਿਨ ਵਿਚ 3 ਵਾਰ ਖਾਣਾ ਖਾਣ ਤੋਂ ਬਾਅਦ',
            'दिन में 3 बार खाना खाने के बाद',
            '3 times daily after meals'
          )
        },
        {
          name: 'Crocin Cold & Flu',
          dosage: '1 tablet',
          duration: '5 days',
          instructions: getText(
            'ਸਵੇਰੇ ਅਤੇ ਸ਼ਾਮ',
            'सुबह और शाम',
            'Morning and evening'
          )
        }
      ],
      followUp: getText(
        '3 ਦਿਨ ਬਾਅਦ ਮਿਲਣਾ ਹੈ',
        '3 दिन बाद मिलना है',
        'Follow up after 3 days'
      )
    };

    setTimeout(() => {
      onComplete(prescription);
    }, 1000);
  };

  const handleConsultationEnd = (prescription?: Prescription) => {
    if (prescription) {
      onComplete(prescription);
    } else {
      endConsultation();
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (mode === 'connecting') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md mx-auto text-center">
          <CardHeader>
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mx-auto mb-4 flex items-center justify-center">
              <img src={doctor.image} alt={doctor.name} className="w-full h-full rounded-full object-cover" />
            </div>
            <CardTitle>{doctor.name}</CardTitle>
            <CardDescription>{doctor.specialty}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="animate-pulse">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-lg">
                {getText('ਡਾਕਟਰ ਨਾਲ ਜੁੜ ਰਹੇ ਹਾਂ...', 'डॉक्टर से जुड़ रहे हैं...', 'Connecting to doctor...')}
              </p>
            </div>
            <div className="flex justify-center">
              <BackendStatusDot />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (mode === 'ended') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md mx-auto text-center">
          <CardHeader>
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full mx-auto mb-4 flex items-center justify-center">
              <FileText className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle>
              {getText('ਸਲਾਹ ਪੂਰੀ ਹੋਈ', 'परामर्श पूरा हुआ', 'Consultation Complete')}
            </CardTitle>
            <CardDescription>
              {getText(
                `ਸਮਾਂ: ${formatTime(consultationTime)}`,
                `समय: ${formatTime(consultationTime)}`,
                `Duration: ${formatTime(consultationTime)}`
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              {getText(
                'ਤੁਹਾਡਾ ਨੁਸਖਾ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ...',
                'आपका नुस्खा तैयार हो रहा है...',
                'Your prescription is being prepared...'
              )}
            </p>
            <div className="animate-pulse">
              <div className="h-2 bg-blue-200 rounded-full">
                <div className="h-2 bg-blue-600 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-3">
              <img 
                src={doctor.image} 
                alt={doctor.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold">{doctor.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  {mode === 'video' && getText('ਵੀਡੀਓ ਕਾਲ', 'वीडियो कॉल', 'Video Call')}
                  {mode === 'audio' && getText('ਆਡੀਓ ਕਾਲ', 'ऑडियो कॉल', 'Audio Call')}
                  {mode === 'text' && getText('ਸੰਦੇਸ਼', 'संदेश', 'Text Chat')}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {(mode === 'video' || mode === 'audio') && (
              <Badge variant="secondary" className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {formatTime(consultationTime)}
              </Badge>
            )}
            <BackendStatusDot />
            {!isOnline && <WifiOff className="h-4 w-4 text-red-500" />}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Video Area */}
        {mode === 'video' && (
          <div className="relative flex-1 bg-black">
            {/* Remote Video */}
            <video 
              ref={remoteVideoRef}
              className="w-full h-full object-cover"
              autoPlay
              playsInline
            />
            
            {/* Local Video */}
            <div className="absolute top-4 right-4 w-32 h-24 bg-gray-800 rounded-lg overflow-hidden">
              <video 
                ref={videoRef}
                className="w-full h-full object-cover"
                autoPlay
                playsInline
                muted
              />
              {!isVideoEnabled && (
                <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                  <VideoOff className="h-6 w-6 text-white" />
                </div>
              )}
            </div>

            {/* Connection Quality Indicator */}
            <div className="absolute top-4 left-4">
              <Badge 
                variant={callQuality === 'excellent' || callQuality === 'good' ? 'default' : 'destructive'}
                className="flex items-center gap-1"
              >
                <Wifi className="h-3 w-3" />
                {callQuality === 'excellent' && getText('ਸ਼ਾਨਦਾਰ', 'उत्कृष्ट', 'Excellent')}
                {callQuality === 'good' && getText('ਚੰਗਾ', 'अच्छा', 'Good')}
                {callQuality === 'poor' && getText('ਮਾੜਾ', 'खराब', 'Poor')}
              </Badge>
            </div>

            {/* Call Quality Warning */}
            {callQuality === 'poor' && (
              <div className="absolute top-16 left-4 right-4">
                <Card className="bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200">
                  <CardContent className="p-3">
                    <p className="text-sm text-yellow-800 dark:text-yellow-200">
                      {getText(
                        'ਨੈਟਵਰਕ ਕਮਜ਼ੋਰ ਹੈ। ਆਡੀਓ ਮੋਡ ਵਿਚ ਜਾਣਾ ਚਾਹੁੰਦੇ ਹੋ?',
                        'नेटवर्क कमजोर है। ऑडियो मोड में जाना चाहते हैं?',
                        'Poor connection. Switch to audio mode?'
                      )}
                    </p>
                    <Button size="sm" variant="outline" className="mt-2" onClick={switchToAudio}>
                      {getText('ਆਡੀਓ ਮੋਡ', 'ऑडियो मोड', 'Audio Mode')}
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        )}

        {/* Audio Only Mode */}
        {mode === 'audio' && (
          <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800">
            <div className="text-center space-y-6">
              <div className="w-32 h-32 bg-blue-200 dark:bg-blue-700 rounded-full mx-auto flex items-center justify-center">
                <img 
                  src={doctor.image} 
                  alt={doctor.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-2">{doctor.name}</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {getText('ਆਡੀਓ ਕਾਲ ਚਾਲੂ ਹੈ', 'ऑडियो कॉल चालू है', 'Audio call in progress')}
                </p>
              </div>
              
              {/* Audio Wave Animation */}
              <div className="flex items-center justify-center gap-1">
                {[1, 2, 3, 4, 5].map(i => (
                  <div
                    key={i}
                    className="w-1 bg-blue-500 rounded-full animate-pulse"
                    style={{
                      height: `${20 + Math.random() * 20}px`,
                      animationDelay: `${i * 0.1}s`
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Text Chat Mode */}
        {mode === 'text' && (
          <div className="flex-1 flex flex-col">
            {/* Symptoms Summary */}
            {symptoms && (
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border-b">
                <p className="text-sm">
                  <strong>{getText('ਤਕਲੀਫ਼:', 'लक्षण:', 'Symptoms:')} </strong>
                  {symptoms}
                </p>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={`flex ${msg.sender === 'patient' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      msg.sender === 'patient' 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.translated && (
                      <p className="text-xs opacity-75 mt-1 italic">
                        {getText('ਅਨੁਵਾਦ:', 'अनुवाद:', 'Translation:')} {msg.translated}
                      </p>
                    )}
                    <p className="text-xs opacity-75 mt-1">
                      {msg.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-200 dark:bg-gray-700 px-4 py-2 rounded-lg">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t bg-white dark:bg-gray-800">
              <div className="flex gap-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={getText('ਸੰਦੇਸ਼ ਲਿਖੋ...', 'संदेश लिखें...', 'Type a message...')}
                  onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                  className="flex-1"
                />
                <Button onClick={sendChatMessage} disabled={!message.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-gray-800 border-t p-4">
        <div className="flex items-center justify-center gap-4">
          {/* Video Toggle */}
          {mode === 'video' && (
            <Button
              variant={isVideoEnabled ? "default" : "destructive"}
              size="lg"
              onClick={toggleVideo}
              className="w-14 h-14 rounded-full"
            >
              {isVideoEnabled ? <Video className="h-6 w-6" /> : <VideoOff className="h-6 w-6" />}
            </Button>
          )}

          {/* Audio Toggle */}
          {(mode === 'video' || mode === 'audio') && (
            <Button
              variant={isAudioEnabled ? "default" : "destructive"}
              size="lg"
              onClick={toggleAudio}
              className="w-14 h-14 rounded-full"
            >
              {isAudioEnabled ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
            </Button>
          )}

          {/* End Call */}
          <Button
            variant="destructive"
            size="lg"
            onClick={endConsultation}
            className="w-14 h-14 rounded-full"
          >
            <PhoneOff className="h-6 w-6" />
          </Button>

          {/* Switch to Text */}
          {mode !== 'text' && (
            <Button
              variant="outline"
              size="lg"
              onClick={switchToText}
              className="w-14 h-14 rounded-full"
            >
              <MessageCircle className="h-6 w-6" />
            </Button>
          )}
        </div>

        {/* Mode Switch Buttons */}
        {mode === 'text' && (
          <div className="flex justify-center gap-2 mt-4">
            <Button variant="outline" onClick={() => setMode('audio')} disabled={!isOnline}>
              <Phone className="mr-2 h-4 w-4" />
              {getText('ਆਡੀਓ', 'ऑडियो', 'Audio')}
            </Button>
            <Button variant="outline" onClick={() => setMode('video')} disabled={!isOnline}>
              <Video className="mr-2 h-4 w-4" />
              {getText('ਵੀਡੀਓ', 'वीडियो', 'Video')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}