import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Send, Bot, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';

interface HealthChatbotScreenProps {
  onBack: () => void;
  isOnline: boolean;
  userLanguage?: 'punjabi' | 'hindi' | 'english';
}

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
}

const translations = {
  punjabi: {
    title: 'ਸਿਹਤ ਚੈਟਬੋਟ',
    placeholder: 'ਆਪਣਾ ਸਿਹਤ ਸਵਾਲ ਟਾਈਪ ਕਰੋ...',
    welcomeMessage: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ ਨਿੱਜੀ ਸਿਹਤ ਸਹਾਇਕ ਹਾਂ। ਮੈਂ ਅੱਜ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?',
    typingIndicator: 'ਟਾਈਪ ਕਰ ਰਿਹਾ ਹੈ...'
  },
  hindi: {
    title: 'स्वास्थ्य चैटबॉट',
    placeholder: 'अपना स्वास्थ्य प्रश्न टाइप करें...',
    welcomeMessage: 'नमस्ते! मैं आपका व्यक्तिगत स्वास्थ्य सहायक हूं। मैं आज आपकी कैसे मदद कर सकता हूं?',
    typingIndicator: 'टाइप कर रहा है...'
  },
  english: {
    title: 'Health Chatbot',
    placeholder: 'Type your health question...',
    welcomeMessage: 'Hello! I am your personal health assistant. How can I help you today?',
    typingIndicator: 'Typing...'
  }
};

export function HealthChatbotScreen({ onBack, isOnline, userLanguage = 'english' }: HealthChatbotScreenProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: translations[userLanguage].welcomeMessage,
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const t = translations[userLanguage];

  // Auto-scroll to bottom when new messages are added
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Mock health responses based on common symptoms and questions
  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (userLanguage === 'punjabi') {
      if (lowerMessage.includes('ਸਿਰ ਦਰਦ') || lowerMessage.includes('ਸਿਰ') || lowerMessage.includes('headache') || lowerMessage.includes('head')) {
        return 'ਸਿਰ ਦਰਦ ਕਈ ਕਾਰਨਾਂ ਨਾਲ ਹੋ ਸਕਦਾ ਹੈ। ਪਾਣੀ ਪੀਓ, ਆਰਾਮ ਕਰੋ ਅਤੇ ਜੇ ਦਰਦ ਬਣਿਆ ਰਹੇ ਤਾਂ ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰੋ।';
      }
      if (lowerMessage.includes('ਬੁਖਾਰ') || lowerMessage.includes('fever')) {
        return 'ਬੁਖਾਰ ਸਰੀਰ ਦਾ ਕੁਦਰਤੀ ਜਵਾਬ ਹੈ। ਪਾਣੀ ਪੀਓ, ਆਰਾਮ ਕਰੋ ਅਤੇ ਜੇ 101°F ਤੋਂ ਉੱਪਰ ਹੋਵੇ ਤਾਂ ਡਾਕਟਰ ਨਾਲ ਮਿਲੋ।';
      }
      if (lowerMessage.includes('ਖੰਘ') || lowerMessage.includes('cough')) {
        return 'ਖੰਘ ਲਈ ਗਰਮ ਪਾਣੀ, ਸ਼ਹਿਦ ਅਤੇ ਆਰਾਮ ਫਾਇਦੇਮੰਦ ਹੈ। ਜੇ 2 ਹਫਤਿਆਂ ਤੋਂ ਜ਼ਿਆਦਾ ਰਹੇ ਤਾਂ ਡਾਕਟਰ ਦਿਖਾਓ।';
      }
      if (lowerMessage.includes('ਪੇਟ') || lowerMessage.includes('stomach') || lowerMessage.includes('pain')) {
        return 'ਪੇਟ ਦਰਦ ਕਈ ਕਾਰਨਾਂ ਨਾਲ ਹੋ ਸਕਦਾ ਹੈ। ਹਲਕਾ ਖਾਣਾ ਖਾਓ, ਪਾਣੀ ਪੀਓ ਅਤੇ ਆਰਾਮ ਕਰੋ। ਜੇ ਦਰਦ ਬਹੁਤ ਜ਼ਿਆਦਾ ਹੈ ਤਾਂ ਤੁਰੰਤ ਡਾਕਟਰ ਨਾਲ ਮਿਲੋ।';
      }
      if (lowerMessage.includes('ਦਵਾਈ') || lowerMessage.includes('medicine')) {
        return 'ਮੈਂ ਦਵਾਈਆਂ ਬਾਰੇ ਜਾਣਕਾਰੀ ਦੇ ਸਕਦਾ ਹਾਂ, ਪਰ ਹਮੇਸ਼ਾ ਆਪਣੇ ਡਾਕਟਰ ਜਾਂ ਫਾਰਮਾਸਿਸਟ ਨਾਲ ਸਲਾਹ ਕਰੋ।';
      }
      return 'ਮੈਂ ਤੁਹਾਡੇ ਸਵਾਲ ਨੂੰ ਸਮਝਣ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰ ਰਿਹਾ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਲੱਛਣਾਂ ਬਾਰੇ ਹੋਰ ਵਿਸਤਾਰ ਨਾਲ ਦੱਸੋ।';
    } else if (userLanguage === 'hindi') {
      if (lowerMessage.includes('सिरदर्द') || lowerMessage.includes('सिर') || lowerMessage.includes('headache') || lowerMessage.includes('head')) {
        return 'सिरदर्द कई कारणों से हो सकता है। पानी पिएं, आराम करें और यदि दर्द बना रहे तो डॉक्टर से सलाह लें।';
      }
      if (lowerMessage.includes('बुखार') || lowerMessage.includes('fever')) {
        return 'बुखार शरीर की प्राकृतिक प्रतिक्रिया है। पानी पिएं, आराम करें और यदि 101°F से ऊपर हो तो डॉक्टर से मिलें।';
      }
      if (lowerMessage.includes('खांसी') || lowerMessage.includes('cough')) {
        return 'खांसी के लिए गर्म पानी, शहद और आराम फायदेमंद है। यदि 2 सप्ताह से अधिक रहे तो डॉक्टर दिखाएं।';
      }
      if (lowerMessage.includes('पेट') || lowerMessage.includes('stomach') || lowerMessage.includes('pain')) {
        return 'पेट दर्द कई कारणों से हो सकता है। हल्का भोजन करें, पानी पिएं और आराम करें। यदि दर्द बहुत तेज है तो तुरंत डॉक्टर से मिलें।';
      }
      if (lowerMessage.includes('दवा') || lowerMessage.includes('medicine')) {
        return 'मैं दवाओं के बारे में जानकारी दे सकता हूं, लेकिन हमेशा अपने डॉक्टर या फार्मासिस्ट से सलाह लें।';
      }
      return 'मैं आपके प्रश्न को समझने की कोशिश कर रहा हूं। कृपया अपने लक्षणों के बारे में और विस्तार से बताएं।';
    } else {
      if (lowerMessage.includes('headache') || lowerMessage.includes('head')) {
        return 'Headaches can have various causes. Stay hydrated, rest, and if pain persists, consult a doctor. Avoid excessive screen time and try gentle neck stretches.';
      }
      if (lowerMessage.includes('fever')) {
        return 'Fever is your body\'s natural response to infection. Stay hydrated, rest, and seek medical attention if temperature exceeds 101°F or persists for more than 3 days.';
      }
      if (lowerMessage.includes('cough')) {
        return 'For cough relief, try warm water with honey, stay hydrated, and avoid irritants. See a doctor if cough persists for more than 2 weeks or is accompanied by blood.';
      }
      if (lowerMessage.includes('cold') || lowerMessage.includes('flu')) {
        return 'For cold/flu symptoms: rest, drink plenty of fluids, use a humidifier, and consider over-the-counter medications. See a doctor if symptoms worsen or last more than 10 days.';
      }
      if (lowerMessage.includes('stomach') || lowerMessage.includes('pain')) {
        return 'Stomach pain can have many causes. Try eating bland foods, staying hydrated, and resting. Seek immediate medical attention if pain is severe or accompanied by vomiting blood.';
      }
      if (lowerMessage.includes('medicine') || lowerMessage.includes('medication')) {
        return 'I can provide general information about medications, but always consult with a healthcare provider or pharmacist for specific medical advice and proper dosage information.';
      }
      if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
        return 'For medical emergencies, please call emergency services immediately or visit the nearest emergency room. I can provide general health information but cannot replace emergency medical care.';
      }
      return 'I\'m here to help with general health questions. Could you please provide more details about your symptoms or health concern?';
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputText),
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 border-b border-gray-800">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="text-white hover:bg-gray-800"
          title={userLanguage === 'punjabi' ? 'ਵਾਪਸ ਜਾਓ' : userLanguage === 'hindi' ? 'वापस जाएं' : 'Go back'}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <h1 className="flex-1 text-center font-inter">{t.title}</h1>
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="text-white hover:bg-gray-800 text-sm"
        >
          {userLanguage === 'punjabi' ? 'ਹੋਮ' : userLanguage === 'hindi' ? 'होम' : 'Home'}
        </Button>
      </div>

      {/* Chat Messages Area */}
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}
            >
              {message.sender === 'bot' && (
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-gray-700 text-white">
                    <Bot className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              )}
              
              <div className={`max-w-[70%] ${message.sender === 'user' ? 'order-2' : ''}`}>
                <div
                  className={`rounded-lg px-4 py-3 ${
                    message.sender === 'user'
                      ? 'bg-[#1C7B65] text-white ml-auto'
                      : 'bg-[#282828] text-white'
                  }`}
                >
                  <p className="font-inter break-words">{message.text}</p>
                </div>
                <p className="text-xs text-gray-400 mt-1 font-inter">
                  {message.timestamp}
                </p>
              </div>

              {message.sender === 'user' && (
                <Avatar className="w-8 h-8 order-3">
                  <AvatarFallback className="bg-[#1C7B65] text-white">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex justify-start items-end gap-2">
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-gray-700 text-white">
                  <Bot className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              <div className="bg-[#282828] rounded-lg px-4 py-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Input Field */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t.placeholder}
              className="bg-[#282828] border-gray-600 text-white placeholder-gray-400 font-inter"
            />
          </div>
          <Button
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className="bg-[#1C7B65] hover:bg-[#155A4A] text-white p-3 rounded-lg"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        
        {!isOnline && (
          <p className="text-sm text-gray-400 mt-2 font-inter">
            {userLanguage === 'punjabi' 
              ? 'ਔਫਲਾਈਨ ਮੋਡ - ਬੇਸਿਕ ਜਾਣਕਾਰੀ ਉਪਲਬਧ ਹੈ'
              : userLanguage === 'hindi'
              ? 'ऑफलाइन मोड - बुनियादी जानकारी उपलब्ध है'
              : 'Offline mode - Basic health information available'}
          </p>
        )}
      </div>
    </div>
  );
}