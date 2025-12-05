import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import synergyLogo from 'figma:asset/74e3e248938fe8df802a8c0fac824035e6e17e2e.png';
import { 
  Stethoscope, 
  MessageSquare, 
  Calendar, 
  FileText, 
  Users, 
  Settings, 
  Phone, 
  Shield, 
  Heart, 
  Bot,
  Smartphone,
  Wifi,
  WifiOff,
  Bell,
  MapPin,
  Star,
  Zap
} from 'lucide-react';
import { BackendStatusDot } from './backend-status-indicator';
import { User, Screen } from '../App';

// Safe hook imports with fallbacks
const useWebSocketSafe = (userId) => {
  try {
    const { useWebSocket } = require('../hooks/useBackendIntegration');
    return useWebSocket(userId);
  } catch (error) {
    return {
      connectionStatus: 'disconnected',
      addEventListener: () => {},
      removeEventListener: () => {},
      sendMessage: () => {}
    };
  }
};

const useAppointmentsSafe = () => {
  try {
    const { useAppointments } = require('../hooks/useBackendIntegration');
    return useAppointments();
  } catch (error) {
    return {
      appointments: [],
      getAppointments: async () => [],
      setAppointments: () => {}
    };
  }
};

const usePrescriptionsSafe = () => {
  try {
    const { usePrescriptions } = require('../hooks/useBackendIntegration');
    return usePrescriptions();
  } catch (error) {
    return {
      prescriptions: [],
      getPrescriptions: async () => [],
      setPrescriptions: () => {}
    };
  }
};

interface EnhancedHomeScreenProps {
  user: User;
  onNavigate: (screen: Screen) => void;
  isOnline: boolean;
}

export function EnhancedHomeScreen({ user, onNavigate, isOnline }: EnhancedHomeScreenProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [upcomingAppointments, setUpcomingAppointments] = useState(0);
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  
  const { connectionStatus, addEventListener } = useWebSocketSafe(user.id);
  const { appointments, getAppointments } = useAppointmentsSafe();
  const { prescriptions, getPrescriptions } = usePrescriptionsSafe();

  const getText = (punjabi: string, hindi: string, english: string) => {
    switch (user.language) {
      case 'punjabi': return punjabi;
      case 'hindi': return hindi;
      case 'english': return english;
    }
  };

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Load user data
  useEffect(() => {
    const loadUserData = async () => {
      try {
        await getAppointments({}, user.language);
        await getPrescriptions(user.language);
      } catch (error) {
        console.warn('Failed to load user data:', error);
      }
    };

    loadUserData();
  }, [user.id, user.language]);

  // WebSocket event listeners
  useEffect(() => {
    const handleNotification = (data: any) => {
      if (data.type === 'doctor_available_rural_area') {
        setUnreadNotifications(prev => prev + 1);
      } else if (data.type === 'appointment_reminder') {
        // Show appointment reminder
      } else if (data.type === 'emergency_ambulance_update') {
        // Handle emergency updates
      }
    };

    addEventListener('notification', handleNotification);
  }, [addEventListener]);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    
    if (hour < 12) {
      return getText('ਸਤ ਸ੍ਰੀ ਅਕਾਲ', 'नमस्ते', 'Good Morning');
    } else if (hour < 17) {
      return getText('ਸਤ ਸ੍ਰੀ ਅਕਾਲ', 'नमस्ते', 'Good Afternoon');
    } else {
      return getText('ਸਤ ਸ੍ਰੀ ਅਕਾਲ', 'नमस्ते', 'Good Evening');
    }
  };

  const quickActions = [
    {
      id: 'one-click-connect',
      title: getText('ਤੁਰੰਤ ਡਾਕਟਰ', 'तुरंत डॉक्टर', 'Quick Doctor'),
      description: getText('ਇੱਕ ਕਲਿੱਕ ਵਿੱਚ ਜੁੜੋ', 'एक क्लिक में जुड़ें', 'Connect instantly'),
      icon: Zap,
      color: 'synergy-emergency-button',
      textColor: 'text-white',
      screen: 'one-click-connect' as Screen,
      urgent: true
    },
    {
      id: 'symptoms',
      title: getText('ਤਕਲੀਫ਼ ਦੱਸੋ', 'लक्षण बताएं', 'Describe Symptoms'),
      description: getText('ਆਵਾਜ਼ ਜਾਂ ਲਿਖ ਕੇ', 'आवाज़ या लिखकर', 'Voice or text input'),
      icon: Stethoscope,
      color: 'synergy-button',
      textColor: 'text-white',
      screen: 'symptoms' as Screen
    },
    {
      id: 'health-chatbot',
      title: getText('AI ਸਹਾਇਕ', 'AI सहायक', 'AI Assistant'),
      description: getText('ਸਿਹਤ ਸਵਾਲ ਪੁੱਛੋ', 'स्वास्थ्य सवाल पूछें', 'Ask health questions'),
      icon: Bot,
      color: 'synergy-accent-button',
      textColor: 'text-white',
      screen: 'health-chatbot' as Screen
    },
    {
      id: 'emergency',
      title: getText('ਐਮਰਜੈਂਸੀ', 'आपातकाल', 'Emergency'),
      description: getText('108 ਜਾਂ ਹਸਪਤਾਲ', '108 या अस्पताल', '108 or hospital'),
      icon: Phone,
      color: 'synergy-emergency-button',
      textColor: 'text-white',
      screen: 'emergency' as Screen,
      urgent: true
    }
  ];

  const mainFeatures = [
    {
      id: 'appointments',
      title: getText('ਮੁਲਾਕਾਤਾਂ', 'अपॉइंटमेंट', 'Appointments'),
      description: getText('ਸਮਾਂ ਬੁੱਕ ਕਰੋ', 'समय बुक करें', 'Schedule visits'),
      icon: Calendar,
      screen: 'appointments' as Screen,
      badge: upcomingAppointments > 0 ? upcomingAppointments : undefined
    },
    {
      id: 'prescriptions',
      title: getText('ਨੁਸਖੇ', 'नुस्खे', 'Prescriptions'),
      description: getText('ਦਵਾਈ ਦੀ ਜਾਣਕਾਰੀ', 'दवाई की जानकारी', 'Medicine information'),
      icon: FileText,
      screen: 'prescriptions' as Screen,
      badge: prescriptions.length > 0 ? prescriptions.length : undefined
    },
    {
      id: 'ehr',
      title: getText('ਸਿਹਤ ਰਿਕਾਰਡ', 'स्वास्थ्य रिकॉर्ड', 'Health Records'),
      description: getText('ਸਾਰੀ ਜਾਣਕਾਰੀ', 'सारी जानकारी', 'Complete history'),
      icon: Heart,
      screen: 'ehr' as Screen
    },
    {
      id: 'family-profile',
      title: getText('ਪਰਿਵਾਰ', 'परिवार', 'Family'),
      description: getText('ਸਾਰੇ ਮੈਂਬਰ', 'सभी सदस्य', 'All members'),
      icon: Users,
      screen: 'family-profile' as Screen,
      badge: user.familyMembers?.length
    },
    {
      id: 'veterinary-diagnosis',
      title: getText('ਪਸ਼ੂ ਸਿਹਤ', 'पशु स्वास्थ्य', 'Animal Health'),
      description: getText('ਪਸ਼ੂਆਂ ਦੀ ਦੇਖਭਾਲ', 'पशुओं की देखभाल', 'Livestock care'),
      icon: Heart,
      screen: 'veterinary-diagnosis' as Screen
    },
    {
      id: 'health-education',
      title: getText('ਸਿਹਤ ਸਿੱਖਿਆ', 'स्वास्थ्य शिक्षा', 'Health Education'),
      description: getText('ਜਾਣਕਾਰੀ ਅਤੇ ਟਿੱਪਸ', 'जानकारी और टिप्स', 'Information & tips'),
      icon: Shield,
      screen: 'health-education' as Screen
    }
  ];

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg border border-synergy-primary/20">
            <img 
              src={synergyLogo} 
              alt="Synergy Logo" 
              className="w-10 h-10 object-contain"
            />
          </div>
          <div>
            <h1 className="text-2xl text-synergy-primary">
              {getGreeting()}, {user.name}!
            </h1>
            <p className="text-synergy-secondary text-sm">
              {getText(
                'ਤੁਹਾਡੀ ਸਿਹਤ ਸਾਡੀ ਜ਼ਿੰਮੇਵਾਰੀ ਹੈ',
                'आपका स्वास्थ्य हमारी जिम्मेदारी है',
                'Your health is our responsibility'
              )}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <BackendStatusDot />
          {!isOnline && <WifiOff className="h-4 w-4 text-red-500" />}
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => onNavigate('settings')}
            className="relative"
          >
            <Settings className="h-5 w-5" />
            {unreadNotifications > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 text-xs p-0 flex items-center justify-center"
              >
                {unreadNotifications}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* Connection Status Alert */}
      {!isOnline && (
        <Card className="border-orange-200 bg-orange-50 dark:bg-orange-900/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <WifiOff className="h-5 w-5 text-orange-600" />
              <div>
                <p className="font-medium text-orange-800 dark:text-orange-200">
                  {getText('ਆਫਲਾਈਨ ਮੋਡ', 'ऑफ़लाइन मोड', 'Offline Mode')}
                </p>
                <p className="text-sm text-orange-700 dark:text-orange-300">
                  {getText(
                    'ਕੁਝ ਸੇਵਾਵਾਂ ਸੀਮਿਤ ਹੋ ਸਕਦੀਆਂ ਹਨ',
                    'कुछ सेवाएं सीमित हो सकती हैं',
                    'Some services may be limited'
                  )}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold mb-4">
          {getText('ਤੁਰੰਤ ਸਹਾਇਤਾ', 'तुरंत सहायता', 'Quick Actions')}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Card 
              key={action.id}
              className={`cursor-pointer transition-all hover:scale-105 ${
                action.urgent ? 'border-red-200 shadow-red-100' : ''
              }`}
              onClick={() => onNavigate(action.screen)}
            >
              <CardContent className="p-4 text-center">
                <div className={`w-12 h-12 ${action.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <action.icon className={`h-6 w-6 ${action.textColor}`} />
                </div>
                <h3 className="font-semibold text-sm mb-1">{action.title}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-300">{action.description}</p>
                {action.urgent && (
                  <Badge variant="destructive" className="mt-2 text-xs">
                    {getText('ਜ਼ਰੂਰੀ', 'जरूरी', 'Urgent')}
                  </Badge>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Main Features */}
      <div>
        <h2 className="text-lg font-semibold mb-4">
          {getText('ਸਿਹਤ ਸੇਵਾਵਾਂ', 'स्वास्थ्य सेवाएं', 'Health Services')}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {mainFeatures.map((feature) => (
            <Card 
              key={feature.id}
              className="cursor-pointer transition-all hover:scale-105 medical-card"
              onClick={() => onNavigate(feature.screen)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <feature.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  {feature.badge && (
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  )}
                </div>
                <h3 className="font-semibold mb-1">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Health Tips */}
      <Card className="health-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5 text-green-600" />
            {getText('ਅੱਜ ਦੀ ਸਿਹਤ ਸਲਾਹ', 'आज की स्वास्थ्य सलाह', "Today's Health Tip")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm">
            {getText(
              'ਰੋਜ਼ਾਨਾ 8-10 ਗਲਾਸ ਪਾਣੀ ਪੀਓ। ਪਾਣੀ ਤੁਹਾਡੇ ਸਰੀਰ ਨੂੰ ਸਾਫ਼ ਰੱਖਦਾ ਹੈ ਅਤੇ ਬਿਮਾਰੀਆਂ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
              'रोजाना 8-10 गिलास पानी पिएं। पानी आपके शरीर को साफ रखता है और बीमारियों से बचाता है।',
              'Drink 8-10 glasses of water daily. Water keeps your body clean and protects from diseases.'
            )}
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-3"
            onClick={() => onNavigate('health-education')}
          >
            {getText('ਹੋਰ ਪੜ੍ਹੋ', 'और पढ़ें', 'Read More')}
          </Button>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card className="emergency-card">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-red-800 dark:text-red-200">
                {getText('ਐਮਰਜੈਂਸੀ ਸੰਪਰਕ', 'आपातकालीन संपर्क', 'Emergency Contact')}
              </h3>
              <p className="text-sm text-red-700 dark:text-red-300">
                {getText('ਮੁਸੀਬਤ ਵਿੱਚ ਤੁਰੰਤ ਸੰਪਰਕ ਕਰੋ', 'मुसीबत में तुरंत संपर्क करें', 'Contact immediately in trouble')}
              </p>
            </div>
            <Button 
              className="bg-red-600 hover:bg-red-700"
              onClick={() => onNavigate('emergency')}
            >
              <Phone className="mr-2 h-4 w-4" />
              108
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Bottom Navigation Hint */}
      <div className="text-center text-sm text-gray-500 pb-8">
        <p>
          {getText(
            'ਸਿਹਤ ਦੀ ਕੋਈ ਵੀ ਸਮੱਸਿਆ ਹੋਵੇ ਤਾਂ ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ',
            'स्वास्थ्य की कोई भी समस्या हो तो हमसे संपर्क करें',
            'Contact us for any health concerns'
          )}
        </p>
      </div>
    </div>
  );
}