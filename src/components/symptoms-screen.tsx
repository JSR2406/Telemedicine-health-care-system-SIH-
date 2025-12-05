import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import { ArrowLeft, Mic, MicOff, Volume2, RotateCcw } from 'lucide-react';

interface SymptomsScreenProps {
  onSubmit: (symptoms: string) => void;
  onBack: () => void;
  isOnline: boolean;
  userLanguage?: 'punjabi' | 'hindi' | 'english';
}

const translations = {
  punjabi: {
    title: 'ਲੱਛਣ ਦੱਸੋ',
    subtitle: 'ਆਪਣੇ ਲੱਛਣਾਂ ਨੂੰ ਬੋਲ ਕੇ ਜਾਂ ਲਿਖ ਕੇ ਦੱਸੋ',
    voiceRecording: 'ਆਵਾਜ਼ ਰਿਕਾਰਡਿੰਗ',
    recording: 'ਰਿਕਾਰਡ ਹੋ ਰਿਹਾ ਹੈ...',
    processing: 'ਆਵਾਜ਼ ਨੂੰ ਸਮਝਿਆ ਜਾ ਰਿਹਾ ਹੈ...',
    startRecording: 'ਰਿਕਾਰਡਿੰਗ ਸ਼ੁਰੂ ਕਰੋ',
    stopRecording: 'ਰਿਕਾਰਡਿੰਗ ਬੰਦ ਕਰੋ',
    offlineMode: 'ਆਫਲਾਈਨ ਮੋਡ - ਆਵਾਜ਼ ਰਿਕਾਰਡਿੰਗ ਸਥਾਨਕ ਤੌਰ ਤੇ ਪ੍ਰੋਸੈਸ ਹੁੰਦੀ ਹੈ',
    typeSymptoms: 'ਜਾਂ ਲਿਖ ਕੇ ਦੱਸੋ',
    placeholder: 'ਮੈਨੂੰ... (ਜਿਵੇਂ ਕਿ: ਸਿਰ ਦਰਦ, ਬੁਖਾਰ, ਖੰਘ, ਪੇਟ ਦਰਦ ਆਦਿ)',
    characters: 'ਅੱਖਰ',
    clear: 'ਸਾਫ਼ ਕਰੋ',
    commonSymptoms: 'ਆਮ ਲੱਛਣ',
    findDoctor: 'ਡਾਕਟਰ ਲੱਭੋ',
    processingText: 'ਪ੍ਰੋਸੈਸ ਹੋ ਰਿਹਾ ਹੈ...',
    mockTranscription: 'ਮੈਨੂੰ ਸਿਰ ਦਰਦ ਅਤੇ ਬੁਖਾਰ ਹੈ। ਪਿਛਲੇ 2 ਦਿਨਾਂ ਤੋਂ ਮੈਂ ਬਹੁਤ ਕਮਜ਼ੋਰ ਮਹਿਸੂਸ ਕਰ ਰਿਹਾ ਹਾਂ।',
    symptomsOptions: ['ਸਿਰ ਦਰਦ', 'ਬੁਖਾਰ', 'ਖੰਘ', 'ਪੇਟ ਦਰਦ', 'ਸਾਹ ਲੈਣ ਵਿੱਚ ਮੁਸ਼ਕਲ', 'ਮਤਲੀ']
  },
  hindi: {
    title: 'लक्षण बताएं',
    subtitle: 'अपने लक्षणों को बोल कर या लिख कर बताएं',
    voiceRecording: 'वॉयस रिकॉर्डिंग',
    recording: 'रिकॉर्ड हो रहा है...',
    processing: 'आवाज़ को समझा जा रहा है...',
    startRecording: 'रिकॉर्डिंग शुरू करें',
    stopRecording: 'रिकॉर्डिंग बंद करें',
    offlineMode: 'ऑफलाइन मोड - वॉयस रिकॉर्डिंग स्थानीय रूप से प्रोसेस होती है',
    typeSymptoms: 'या लिख कर बताएं',
    placeholder: 'मुझे... (जैसे कि: सिरदर्द, बुखार, खांसी, पेट दर्द आदि)',
    characters: 'अक्षर',
    clear: 'साफ़ करें',
    commonSymptoms: 'आम लक्षण',
    findDoctor: 'डॉक्टर खोजें',
    processingText: 'प्रोसेस हो रहा है...',
    mockTranscription: 'मुझे सिरदर्द और बुखार है। पिछले 2 दिनों से मैं बहुत कमजोर महसूस कर रहा हूं।',
    symptomsOptions: ['सिरदर्द', 'बुखार', 'खांसी', 'पेट दर्द', 'सांस लेने में कठिनाई', 'मतली']
  },
  english: {
    title: 'Describe Symptoms',
    subtitle: 'Tell us about your symptoms by speaking or typing',
    voiceRecording: 'Voice Recording',
    recording: 'Recording...',
    processing: 'Processing voice...',
    startRecording: 'Start Recording',
    stopRecording: 'Stop Recording',
    offlineMode: 'Offline mode - Voice recording processed locally',
    typeSymptoms: 'Or Type Your Symptoms',
    placeholder: 'I have... (e.g., headache, fever, cough, stomach pain, etc.)',
    characters: 'characters',
    clear: 'Clear',
    commonSymptoms: 'Common Symptoms',
    findDoctor: 'Find Doctor',
    processingText: 'Processing...',
    mockTranscription: 'I have headache and fever. I have been feeling very weak for the past 2 days.',
    symptomsOptions: ['Headache', 'Fever', 'Cough', 'Stomach Pain', 'Breathing Difficulty', 'Nausea']
  }
};

export function SymptomsScreen({ onSubmit, onBack, isOnline, userLanguage = 'english' }: SymptomsScreenProps) {
  const [symptoms, setSymptoms] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const t = translations[userLanguage];

  // Mock voice recording simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      setRecordingTime(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const startRecording = () => {
    setIsRecording(true);
    setIsProcessing(false);
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsProcessing(true);
    
    // Simulate voice processing
    setTimeout(() => {
      const mockTranscription = t.mockTranscription;
      setSymptoms(prev => prev + (prev ? ' ' : '') + mockTranscription);
      setIsProcessing(false);
    }, 2000);
  };

  const speakText = () => {
    if ('speechSynthesis' in window && symptoms) {
      const utterance = new SpeechSynthesisUtterance(symptoms);
      utterance.lang = userLanguage === 'punjabi' ? 'pa-IN' : userLanguage === 'hindi' ? 'hi-IN' : 'en-US';
      speechSynthesis.speak(utterance);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    if (symptoms.trim()) {
      onSubmit(symptoms.trim());
    }
  };

  return (
    <div className="min-h-screen p-4 pt-16">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl">{t.title}</h1>
            <p className="text-gray-600 text-sm">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Voice Recording Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="w-5 h-5" />
              {t.voiceRecording}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center">
              <div className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                isRecording ? 'bg-red-100 animate-pulse' : 'bg-blue-100'
              }`}>
                {isRecording ? (
                  <MicOff className="w-8 h-8 text-red-600" />
                ) : (
                  <Mic className="w-8 h-8 text-blue-600" />
                )}
              </div>
            </div>

            {isRecording && (
              <div className="text-center">
                <p className="text-red-600">{t.recording} {formatTime(recordingTime)}</p>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className="bg-red-600 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min((recordingTime / 60) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            )}

            {isProcessing && (
              <div className="text-center">
                <div className="inline-flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <span className="text-blue-600">{t.processing}</span>
                </div>
              </div>
            )}

            <div className="flex gap-2 justify-center">
              {!isRecording ? (
                <Button onClick={startRecording} className="gap-2">
                  <Mic className="w-4 h-4" />
                  {t.startRecording}
                </Button>
              ) : (
                <Button onClick={stopRecording} variant="destructive" className="gap-2">
                  <MicOff className="w-4 h-4" />
                  {t.stopRecording}
                </Button>
              )}
              
              {symptoms && (
                <Button onClick={speakText} variant="outline" size="icon">
                  <Volume2 className="w-4 h-4" />
                </Button>
              )}
            </div>

            {!isOnline && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-center">
                <p className="text-amber-800 text-sm">
                  {t.offlineMode}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Text Input Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>{t.typeSymptoms}</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder={t.placeholder}
              className="min-h-[120px] text-lg"
              dir="auto"
            />
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm text-gray-500">
                {symptoms.length} {t.characters}
              </span>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => setSymptoms('')}
                className="gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                {t.clear}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Common Symptoms Quick Select */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>{t.commonSymptoms}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              {t.symptomsOptions.map((symptom) => (
                <Button
                  key={symptom}
                  variant="outline"
                  size="sm"
                  onClick={() => setSymptoms(prev => 
                    prev ? `${prev}, ${symptom}` : symptom
                  )}
                  className="text-sm h-auto py-2 px-3"
                >
                  {symptom}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <Button 
          onClick={handleSubmit}
          className="w-full text-lg py-6"
          disabled={!symptoms.trim() || isRecording || isProcessing}
        >
          {isProcessing ? t.processingText : t.findDoctor}
        </Button>
      </div>
    </div>
  );
}