import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, Video, VideoOff, Mic, MicOff, Phone, PhoneOff, MessageCircle, FileText } from 'lucide-react';
import type { Doctor, Prescription } from '../App';

interface ConsultationScreenProps {
  doctor: Doctor;
  symptoms: string;
  onComplete: (prescription: Prescription) => void;
  onBack: () => void;
  isOnline: boolean;
}

export function ConsultationScreen({ doctor, symptoms, onComplete, onBack, isOnline }: ConsultationScreenProps) {
  const [callState, setCallState] = useState<'waiting' | 'connected' | 'ended'>('waiting');
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const [showPrescription, setShowPrescription] = useState(false);

  // Mock consultation timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callState === 'connected') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callState]);

  // Auto-connect simulation
  useEffect(() => {
    if (isOnline) {
      const timer = setTimeout(() => {
        setCallState('connected');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOnline]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const endCall = () => {
    setCallState('ended');
    setShowPrescription(true);
  };

  const generatePrescription = (): Prescription => {
    return {
      id: Math.random().toString(36).substr(2, 9),
      doctorName: doctor.name,
      date: new Date().toLocaleDateString(),
      diagnosis: 'ਵਾਇਰਲ ਫੀਵਰ ਅਤੇ ਸਿਰ ਦਰਦ (Viral Fever and Headache)',
      medicines: [
        {
          name: 'ਪੈਰਾਸੀਟਾਮੋਲ (Paracetamol) 500mg',
          dosage: '1 ਗੋਲੀ',
          duration: '3 ਦਿਨ',
          instructions: 'ਦਿਨ ਵਿੱਚ 3 ਵਾਰ ਖਾਣੇ ਤੋਂ ਬਾਅਦ'
        },
        {
          name: 'ਸੈਟਰੀਜ਼ਿਨ (Cetirizine) 10mg',
          dosage: '1 ਗੋਲੀ',
          duration: '5 ਦਿਨ',
          instructions: 'ਦਿਨ ਵਿੱਚ 1 ਵਾਰ ਰਾਤ ਨੂੰ'
        }
      ],
      followUp: '3 ਦਿਨ ਬਾਅਦ ਜੇਕਰ ਬੁਖਾਰ ਨਾ ਉਤਰੇ'
    };
  };

  const completePrescription = () => {
    const prescription = generatePrescription();
    onComplete(prescription);
  };

  if (!isOnline) {
    return (
      <div className="min-h-screen p-4 pt-16">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl">ਸਲਾਹ (Consultation)</h1>
          </div>
          
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <PhoneOff className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="font-semibold mb-2">ਇੰਟਰਨੈੱਟ ਦੀ ਲੋੜ</h3>
              <p className="text-gray-600 mb-4">
                ਵੀਡੀਓ ਕਾਲ ਲਈ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਚਾਹੀਦਾ ਹੈ।
              </p>
              <Button onClick={onBack}>ਵਾਪਸ ਜਾਓ</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pt-16 bg-gray-900">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6 text-white">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-white hover:bg-gray-800">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl">Dr. {doctor.name}</h1>
            <p className="text-gray-300 text-sm">
              {callState === 'waiting' && 'ਡਾਕਟਰ ਨਾਲ ਜੁੜ ਰਹੇ ਹਾਂ...'}
              {callState === 'connected' && `ਕਾਲ ਚਾਲੂ - ${formatDuration(callDuration)}`}
              {callState === 'ended' && 'ਕਾਲ ਖਤਮ'}
            </p>
          </div>
        </div>

        {/* Video Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {/* Doctor Video */}
          <div className="lg:col-span-2">
            <Card className="bg-black border-gray-700 overflow-hidden h-96">
              <div className="relative w-full h-full">
                {callState === 'waiting' ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-white">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                      <p>ਡਾਕਟਰ ਨਾਲ ਜੁੜ ਰਹੇ ਹਾਂ...</p>
                    </div>
                  </div>
                ) : (
                  <>
                    <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded">
                      Dr. {doctor.name}
                    </div>
                  </>
                )}
              </div>
            </Card>
          </div>

          {/* Patient Video (Self) */}
          <div>
            <Card className="bg-black border-gray-700 overflow-hidden h-96">
              <div className="relative w-full h-full">
                {isVideoOn ? (
                  <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl">ਤੁਸੀਂ</span>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <VideoOff className="w-12 h-12 text-gray-400" />
                  </div>
                )}
                <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded">
                  ਤੁਸੀਂ (You)
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mb-6">
          <Button
            variant={isMicOn ? "default" : "destructive"}
            size="lg"
            onClick={() => setIsMicOn(!isMicOn)}
            className="rounded-full w-14 h-14"
          >
            {isMicOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </Button>

          <Button
            variant={isVideoOn ? "default" : "destructive"}
            size="lg"
            onClick={() => setIsVideoOn(!isVideoOn)}
            className="rounded-full w-14 h-14"
          >
            {isVideoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
          </Button>

          <Button
            variant="destructive"
            size="lg"
            onClick={endCall}
            className="rounded-full w-14 h-14"
            disabled={callState !== 'connected'}
          >
            <PhoneOff className="w-6 h-6" />
          </Button>
        </div>

        {/* Chat/Notes Section */}
        {callState === 'connected' && (
          <Card className="bg-gray-800 border-gray-700 text-white">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                ਸਲਾਹ ਨੋਟਸ (Consultation Notes)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-blue-600 rounded-lg">
                  <p className="text-sm"><strong>ਮਰੀਜ਼ ਦੇ ਲੱਛਣ:</strong></p>
                  <p>{symptoms}</p>
                </div>
                <div className="p-3 bg-green-600 rounded-lg">
                  <p className="text-sm"><strong>ਡਾਕਟਰ ਦੀ ਸਲਾਹ:</strong></p>
                  <p>ਇਹ ਵਾਇਰਲ ਫੀਵਰ ਲਗਦਾ ਹੈ। ਆਰਾਮ ਕਰੋ ਅਤੇ ਪਾਣੀ ਪੀਓ।</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Prescription Modal */}
        {showPrescription && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  ਡਿਜਿਟਲ ਨੁਸਖਾ (Digital Prescription)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-b pb-4">
                  <h3 className="font-semibold">Dr. {doctor.name}</h3>
                  <p className="text-sm text-gray-600">{doctor.specialty}</p>
                  <p className="text-sm text-gray-600">ਮਿਤੀ: {new Date().toLocaleDateString()}</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">ਤਸ਼ਖੀਸ (Diagnosis):</h4>
                  <p className="text-gray-700">ਵਾਇਰਲ ਫੀਵਰ ਅਤੇ ਸਿਰ ਦਰਦ</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">ਦਵਾਈਆਂ (Medicines):</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <h5 className="font-medium">ਪੈਰਾਸੀਟਾਮੋਲ 500mg</h5>
                      <p className="text-sm text-gray-600">1 ਗੋਲੀ, ਦਿਨ ਵਿੱਚ 3 ਵਾਰ, 3 ਦਿਨ</p>
                      <p className="text-sm text-gray-600">ਖਾਣੇ ਤੋਂ ਬਾਅਦ</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <h5 className="font-medium">ਸੈਟਰੀਜ਼ਿਨ 10mg</h5>
                      <p className="text-sm text-gray-600">1 ਗੋਲੀ, ਦਿਨ ਵਿੱਚ 1 ਵਾਰ, 5 ਦਿਨ</p>
                      <p className="text-sm text-gray-600">ਰਾਤ ਨੂੰ</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">ਅਗਲੀ ਮੁਲਾਕਾਤ (Follow-up):</h4>
                  <p className="text-gray-700">3 ਦਿਨ ਬਾਅਦ ਜੇਕਰ ਬੁਖਾਰ ਨਾ ਉਤਰੇ</p>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={completePrescription} className="flex-1">
                    ਨੁਸਖਾ ਸੇਵ ਕਰੋ
                  </Button>
                  <Button variant="outline" onClick={() => setShowPrescription(false)}>
                    ਬੰਦ ਕਰੋ
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}