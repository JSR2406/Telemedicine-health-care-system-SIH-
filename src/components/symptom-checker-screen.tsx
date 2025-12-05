import React, { useState, useEffect, useCallback } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Bot, Mic, Send, Clock, AlertTriangle } from 'lucide-react';

interface SymptomCheckerScreenProps {
  onComplete: (symptoms: string, severity: 'low' | 'medium' | 'high', recommendations: string[]) => void;
  onBack: () => void;
  isOnline: boolean;
  userLanguage?: 'punjabi' | 'hindi' | 'english';
}

interface ChatMessage {
  id: string;
  type: 'bot' | 'user';
  message: string;
  timestamp: Date;
  options?: string[];
}

export function SymptomCheckerScreen({ onComplete, onBack, isOnline, userLanguage = 'punjabi' }: SymptomCheckerScreenProps) {
  // Language text helper
  const getText = useCallback((punjabi: string, hindi: string, english: string) => {
    switch (userLanguage) {
      case 'punjabi': return punjabi;
      case 'hindi': return hindi;
      case 'english': return english;
      default: return english;
    }
  }, [userLanguage]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userResponses, setUserResponses] = useState<string[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high'>('low');

  const questions = [
    {
      id: 1,
      question: getText(
        "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ AI ਸਿਹਤ ਸਹਾਇਕ ਹਾਂ। ਤੁਹਾਨੂੰ ਕੀ ਸਮੱਸਿਆ ਹੈ?",
        "नमस्कार! मैं आपका AI स्वास्थ्य सहायक हूं। आपकी क्या समस्या है?",
        "Hello! I'm your AI health assistant. What's troubling you?"
      ),
      options: [
        getText("ਬੁਖਾਰ", "बुखार", "Fever"),
        getText("ਸਿਰ ਦਰਦ", "सिर दर्द", "Headache"),
        getText("ਪੇਟ ਦਰਦ", "पेट दर्द", "Stomach pain"),
        getText("ਸਾਹ ਦੀ ਸਮੱਸਿਆ", "सांस की समस्या", "Breathing problem"),
        getText("ਹੋਰ", "अन्य", "Other")
      ]
    },
    {
      id: 2,
      question: getText(
        "ਇਹ ਸਮੱਸਿਆ ਕਦੋਂ ਤੋਂ ਹੈ?",
        "यह समस्या कब से है?",
        "How long have you had this problem?"
      ),
      options: [
        getText("ਅੱਜ ਤੋਂ", "आज से", "Since today"),
        getText("2-3 ਦਿਨ", "2-3 दिन", "2-3 days"),
        getText("ਇੱਕ ਹਫ਼ਤਾ", "एक सप्ताह", "One week"),
        getText("ਬਹੁਤ ਸਮੇਂ ਤੋਂ", "बहुत समय से", "For a long time")
      ]
    },
    {
      id: 3,
      question: getText(
        "ਦਰਦ ਜਾਂ ਸਮੱਸਿਆ ਕਿੰਨੀ ਤੇਜ਼ ਹੈ?",
        "दर्द या समस्या कितनी तेज़ है?",
        "How severe is the pain or problem?"
      ),
      options: [
        getText("ਹਲਕੀ", "हल्की", "Mild"),
        getText("ਮੱਧਮ", "मध्यम", "Moderate"),
        getText("ਤੇਜ਼", "तेज़", "Severe"),
        getText("ਬਹੁਤ ਤੇਜ਼", "बहुत तेज़", "Very severe")
      ]
    },
    {
      id: 4,
      question: getText(
        "ਕੀ ਤੁਹਾਨੂੰ ਬੁਖਾਰ ਹੈ?",
        "क्या आपको बुखार है?",
        "Do you have fever?"
      ),
      options: [
        getText("ਹਾਂ", "हां", "Yes"),
        getText("ਨਹੀਂ", "नहीं", "No"),
        getText("ਪਤਾ ਨਹੀਂ", "पता नहीं", "Not sure")
      ]
    },
    {
      id: 5,
      question: getText(
        "ਕੀ ਤੁਸੀਂ ਕੋਈ ਦਵਾਈ ਲੈ ਰਹੇ ਹੋ?",
        "क्या आप कोई दवाई ले रहे हैं?",
        "Are you taking any medication?"
      ),
      options: [
        getText("ਹਾਂ", "हां", "Yes"),
        getText("ਨਹੀਂ", "नहीं", "No"),
        getText("ਘਰੇਲੂ ਨੁਸਖੇ", "घरेलू नुस्खे", "Home remedies")
      ]
    }
  ];

  useEffect(() => {
    // Start with the first question
    addBotMessage(questions[0].question, questions[0].options);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const addBotMessage = (message: string, options?: string[]) => {
    const newMessage: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'bot',
      message,
      timestamp: new Date(),
      options
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const addUserMessage = (message: string) => {
    const newMessage: ChatMessage = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'user',
      message,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
    setUserResponses(prev => [...prev, message]);
  };

  const handleOptionSelect = (option: string) => {
    addUserMessage(option);
    
    // Analyze response and calculate severity
    analyzeSeverity(option, currentQuestionIndex);
    
    // Move to next question
    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < questions.length) {
      setCurrentQuestionIndex(nextIndex);
      setTimeout(() => {
        addBotMessage(questions[nextIndex].question, questions[nextIndex].options);
      }, 1000);
    } else {
      // All questions completed
      setTimeout(() => {
        completeAssessment();
      }, 1000);
    }
  };

  const analyzeSeverity = (response: string, questionIndex: number) => {
    // Simple severity analysis based on responses
    let currentSeverity = severity;
    
    switch (questionIndex) {
      case 0: // Main symptom
        if (response.includes('ਸਾਹ') || response.includes('ਤੇਜ਼')) {
          currentSeverity = 'high';
        }
        break;
      case 2: // Pain level
        if (response.includes('ਤੇਜ਼') || response.includes('ਬਹੁਤ')) {
          currentSeverity = currentSeverity === 'low' ? 'medium' : 'high';
        }
        break;
      case 3: // Fever
        if (response === 'ਹਾਂ') {
          currentSeverity = currentSeverity === 'low' ? 'medium' : currentSeverity;
        }
        break;
    }
    
    setSeverity(currentSeverity);
  };

  const completeAssessment = () => {
    const recommendations = generateRecommendations();
    const symptomsText = userResponses.join(', ');
    
    addBotMessage(`ਤੁਹਾਡੇ ਲੱਛਣਾਂ ਦੇ ਆਧਾਰ ਤੇ, ਮੈਂ ਸਮਝਦਾ ਹਾਂ ਕਿ ਤੁਹਾਨੂੰ ${getSeverityText(severity)} ਸਮੱਸਿਆ ਹੈ। ਮੈਂ ਤੁਹਾਨੂੰ ਇੱਕ ਡਾਕਟਰ ਨਾਲ ਮਿਲਾ ਰਿਹਾ ਹਾਂ।`);
    
    setTimeout(() => {
      onComplete(symptomsText, severity, recommendations);
    }, 2000);
  };

  const generateRecommendations = () => {
    const recommendations = [];
    
    switch (severity) {
      case 'high':
        recommendations.push('ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਮਿਲੋ');
        recommendations.push('ਆਰਾਮ ਕਰੋ');
        break;
      case 'medium':
        recommendations.push('ਜਲਦੀ ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਲਓ');
        recommendations.push('ਪਾਣੀ ਪੀਓ');
        break;
      case 'low':
        recommendations.push('ਘਰੇਲੂ ਇਲਾਜ ਕਰੋ');
        recommendations.push('ਆਰਾਮ ਕਰੋ');
        break;
    }
    
    return recommendations;
  };

  const getSeverityText = (severity: string) => {
    switch (severity) {
      case 'high': return 'ਗੰਭੀਰ';
      case 'medium': return 'ਮੱਧਮ';
      case 'low': return 'ਹਲਕੀ';
      default: return 'ਸਾਧਾਰਣ';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };

  const handleVoiceInput = () => {
    setIsRecording(!isRecording);
    // Simulate voice input
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        // Simulate voice recognition result
        handleOptionSelect("ਮੈਨੂੰ ਸਿਰ ਦਰਦ ਹੈ");
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen p-4 pt-16 medical-bg">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl">
              🤖 {getText('AI ਸਿਹਤ ਜਾਂਚ', 'AI स्वास्थ्य जांच', 'AI Health Checker')}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {getText(
                'ਪਹਿਲਾਂ ਮੇਰੇ ਸਵਾਲਾਂ ਦਾ ਜਵਾਬ ਦਿਓ',
                'पहले मेरे सवालों का जवाब दें',
                'Please answer my questions first'
              )}
            </p>
          </div>
          <Badge className={getSeverityColor(severity)}>
            {getSeverityText(severity)}
          </Badge>
        </div>

        {/* Progress */}
        <Card className="medical-card mb-6">
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600 dark:text-gray-300">
                ਸਵਾਲ {currentQuestionIndex + 1} / {questions.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </CardContent>
        </Card>

        {/* Chat Messages */}
        <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] ${
                message.type === 'bot' 
                  ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-900 dark:text-blue-100' 
                  : 'bg-green-100 dark:bg-green-900/30 text-green-900 dark:text-green-100'
              } rounded-lg p-3`}>
                {message.type === 'bot' && (
                  <div className="flex items-center gap-2 mb-2">
                    <Bot className="w-4 h-4" />
                    <span className="text-xs font-medium">AI ਸਹਾਇਕ</span>
                  </div>
                )}
                <p className="text-sm">{message.message}</p>
                <div className="text-xs opacity-75 mt-1">
                  {message.timestamp.toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Current Question Options */}
        {currentQuestionIndex < questions.length && messages.length > 0 && (
          <Card className="medical-card">
            <CardContent className="pt-4">
              <div className="space-y-3">
                {questions[currentQuestionIndex]?.options?.map((option, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    onClick={() => handleOptionSelect(option)}
                    className="w-full justify-start text-left h-auto p-3"
                  >
                    {option}
                  </Button>
                ))}
              </div>
              
              {/* Voice Input */}
              <div className="flex gap-2 mt-4">
                <Button
                  variant="outline"
                  onClick={handleVoiceInput}
                  className={`flex-1 gap-2 ${isRecording ? 'bg-red-100 dark:bg-red-900/30 border-red-300' : ''}`}
                  disabled={!isOnline}
                >
                  <Mic className={`w-4 h-4 ${isRecording ? 'text-red-600 animate-pulse' : ''}`} />
                  {isRecording ? 'ਸੁਣ ਰਿਹਾ ਹਾਂ...' : 'ਬੋਲ ਕੇ ਜਵਾਬ ਦਿਓ'}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Emergency Notice */}
        {severity === 'high' && (
          <Card className="medical-card mt-4 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-700">
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <div>
                  <h4 className="font-medium text-red-800 dark:text-red-300">ਸਾਵਧਾਨ!</h4>
                  <p className="text-sm text-red-700 dark:text-red-400">
                    ਤੁਹਾਡੇ ਲੱਛਣ ਗੰਭੀਰ ਲਗ ਰਹੇ ਹਨ। ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਮਿਲੋ।
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Offline Notice */}
        {!isOnline && (
          <Card className="medical-card mt-4 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-700">
            <CardContent className="pt-4">
              <p className="text-amber-800 dark:text-amber-300 text-sm">
                ⚠️ ਆਫਲਾਈਨ ਮੋਡ - ਵੌਇਸ ਫੀਚਰ ਕੰਮ ਨਹੀਂ ਕਰ ਰਿਹਾ। ਸਿਰਫ਼ ਬਟਨ ਦਬਾ ਕੇ ਜਵਾਬ ਦਿਓ।
              </p>
            </CardContent>
          </Card>
        )}

        {/* Voice Assistant Guide */}
        <Card className="medical-card mt-4 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-700">
          <CardContent className="pt-4">
            <div className="text-center">
              <h4 className="font-medium mb-2">🎤 ਵੌਇਸ ਗਾਈਡ</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                "ਮੈਨੂੰ ਸਿਰ ਦਰਦ ਹੈ" ਜਾਂ "ਮੈਨੂੰ ਬੁਖਾਰ ਹੈ" ਬੋਲੋ
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}