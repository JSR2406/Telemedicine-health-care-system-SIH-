import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Stethoscope, FileText, Clock, Phone, User, Settings, Heart, Users, Bot, ShoppingCart } from 'lucide-react';
import type { User, Screen } from '../App';
import synergyLogo from 'figma:asset/8a3238af59ad77e3e19960deb6f484b06829a7f7.png';

interface HomeScreenProps {
  user: User;
  onNavigate: (screen: Screen) => void;
  isOnline: boolean;
}

export function HomeScreen({ user, onNavigate, isOnline }: HomeScreenProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (user.language === 'punjabi') {
      if (hour < 12) return 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ';
      if (hour < 17) return 'ਨਮਸਕਾਰ';
      return 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ';
    }
    if (user.language === 'hindi') {
      if (hour < 12) return 'नमस्कार';
      if (hour < 17) return 'नमस्कार';
      return 'नमस्कार';
    }
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getText = (punjabi: string, hindi: string, english: string) => {
    switch (user.language) {
      case 'punjabi': return punjabi;
      case 'hindi': return hindi;
      default: return english;
    }
  };

  return (
    <div className="min-h-screen p-4 pt-16 medical-bg">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md border border-blue-100">
                <img 
                  src={synergyLogo} 
                  alt="Gramin Swasthya Connect" 
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div>
                <h1 className="text-2xl">
                  {getGreeting()}, {user.name}
                </h1>
                <p className="text-gray-600 dark:text-gray-300">
                  {getText(
                    'ਤੁਸੀਂ ਅੱਜ ਕਿਵੇਂ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ?',
                    'आज आप कैसा महसूस कर रहे हैं?',
                    'How are you feeling today?'
                  )}
                </p>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Hero Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow doctor-card" 
                onClick={() => onNavigate('one-click-connect')}>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Stethoscope className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-lg">
                    ⚡ {getText(
                      'ਇੱਕ ਕਲਿੱਕ ਵਿੱਚ ਡਾਕਟਰ',
                      'एक क्लिक में डॉक्टर',
                      'One-Click Doctor'
                    )}
                  </CardTitle>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {getText('ਬਿਨਾਂ ਰਜਿਸਟਰੇਸ਼ਨ', 'बिना रजिस्ट्रेशन', 'No registration needed')}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {getText(
                  'ਤੁਰੰਤ ਸਿਹਤ ਸਲਾਹ ਲਓ',
                  'तुरंत स्वास्थ्य सलाह लें',
                  'Get instant health advice'
                )}
              </p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow emergency-card"
                onClick={() => onNavigate('emergency')}>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center">
                  <Phone className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <CardTitle className="text-lg text-red-600">
                    🚨 {getText(
                      'ਐਮਰਜੈਂਸੀ',
                      'आपातकाल',
                      'Emergency'
                    )}
                  </CardTitle>
                  <p className="text-xs text-red-500">
                    {getText('108 - ਐਮਬੂਲੈਂਸ', '108 - एम्बुलेंस', '108 - Ambulance')}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {getText(
                  'ਤੁਰੰਤ ਮਦਦ ਅਤੇ ਐਮਬੂਲੈਂਸ ਸੇਵਾ',
                  'तुरंत सहायता और एम्बुलेंस सेवा',
                  'Immediate help and ambulance service'
                )}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Smart Health Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="cursor-pointer hover:shadow-lg transition-shadow medical-card"
                onClick={() => onNavigate('symptom-checker')}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-medium">
                    🤖 {getText('AI ਸਿਹਤ ਜਾਂਚ', 'AI स्वास्थ्य जांच', 'AI Health Checker')}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {getText('ਪਹਿਲਾਂ ਸਵਾਲ ਜਵਾਬ', 'पहले सवाल जवाब', 'Pre-consultation questions')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow medical-card"
                onClick={() => onNavigate('health-chatbot')}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Bot className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium">
                    💬 {getText('ਸਿਹਤ ਚੈਟਬੋਟ', 'स्वास्थ्य चैटबॉट', 'Health Chatbot')}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {getText('ਤੁਰੰਤ ਜਵਾਬ ਪਾਓ', 'तुरंत जवाब पाएं', 'Get instant answers')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow medical-card"
                onClick={() => onNavigate('family-profile')}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium">
                    👨‍👩‍👧‍👦 {getText('ਪਰਿਵਾਰਕ ਪ੍ਰੋਫਾਇਲ', 'पारिवारिक प्रोफाइल', 'Family Profile')}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {getText('ਸਾਰੇ ਮੈਂਬਰ ਦੀ ਦੇਖਭਾਲ', 'सभी सदस्यों की देखभाल', 'Manage all members')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="medical-card cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onNavigate('prescriptions')}>
            <CardContent className="pt-4 text-center">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-medium text-sm mb-1">
                {getText('ਨੁਸਖੇ', 'नुस्खे', 'Prescriptions')}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                {getText('ਦਵਾਈਆਂ ਦੇਖੋ', 'दवाइयां देखें', 'View medicines')}
              </p>
            </CardContent>
          </Card>

          <Card className="medical-card cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onNavigate('appointments')}>
            <CardContent className="pt-4 text-center">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-medium text-sm mb-1">
                {getText('ਮੁਲਾਕਾਤਾਂ', 'मुलाकातें', 'Appointments')}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                {getText('ਸਮਾਂ ਤਿਆਰ ਕਰੋ', 'समय तय करें', 'Schedule time')}
              </p>
            </CardContent>
          </Card>

          <Card className="medical-card cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onNavigate('medical-history')}>
            <CardContent className="pt-4 text-center">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-medium text-sm mb-1">
                {getText('ਇਤਿਹਾਸ', 'इतिहास', 'History')}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                {getText('ਰਿਕਾਰਡ ਦੇਖੋ', 'रिकॉर्ड देखें', 'View records')}
              </p>
            </CardContent>
          </Card>

          <Card className="medical-card cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onNavigate('vitals')}>
            <CardContent className="pt-4 text-center">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="font-medium text-sm mb-1">
                {getText('ਵਾਇਟਲ', 'वाइटल', 'Vitals')}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                {getText('ਸਿਹਤ ਮਾਪ', 'स्वास्थ्य माप', 'Health metrics')}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Additional Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="medical-card cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onNavigate('medication-reminders')}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900/30 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-pink-600" />
                </div>
                <div>
                  <h3 className="font-medium">
                    {getText('ਦਵਾਈ ਰਿਮਾਈਂਡਰ', 'दवा रिमाइंडर', 'Pill Reminders')}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {getText('ਯਾਦ ਦਿਵਾਉਣਾ', 'याद दिलाना', 'Medicine alerts')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="medical-card cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => onNavigate('health-education')}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-medium">
                    {getText('ਸਿਹਤ ਸਿੱਖਿਆ', 'स्वास्थ्य शिक्षा', 'Health Education')}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {getText('ਜਾਣਕਾਰੀ ਪੜ੍ਹੋ', 'जानकारी पढ़ें', 'Learn health tips')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-lg transition-shadow medical-card"
                onClick={() => onNavigate('pharmacy')}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-medium">
                    🏪 {getText('ਨਜ਼ਦੀਕੀ ਫਾਰਮੇਸੀ', 'नजदीकी फार्मेसी', 'Nearby Pharmacy')}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {getText('ਦਵਾਈ ਕੀਮਤ ਦੇਖੋ', 'दवा की कीमत देखें', 'Check medicine prices')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* New Advanced Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="medical-card cursor-pointer hover:shadow-lg transition-shadow border-green-200 dark:border-green-700"
                onClick={() => onNavigate('veterinary-diagnosis')}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <span className="text-lg">🐄</span>
                </div>
                <div>
                  <h3 className="font-medium">
                    🩺 {getText('ਪਸ਼ੂ ਸਿਹਤ AI', 'पशु स्वास्थ्य AI', 'Animal Health AI')}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {getText('ਪਸ਼ੂਆਂ ਦੀ ਜਾਂਚ', 'पशुओं की जांच', 'Veterinary diagnosis')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="medical-card cursor-pointer hover:shadow-lg transition-shadow border-blue-200 dark:border-blue-700"
                onClick={() => onNavigate('ehr')}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium">
                    📊 {getText('ਸਿਹਤ ਰਿਕਾਰਡ', 'स्वास्थ्य रिकॉर्ड', 'Health Records')}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {getText('ਪੂਰਾ EHR ਸਿਸਟਮ', 'पूरा EHR सिस्टम', 'Complete EHR system')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="medical-card cursor-pointer hover:shadow-lg transition-shadow border-purple-200 dark:border-purple-700"
                onClick={() => onNavigate('feedback')}>
            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <span className="text-lg">⭐</span>
                </div>
                <div>
                  <h3 className="font-medium">
                    📝 {getText('ਫੀਡਬੈਕ', 'फीडबैक', 'Feedback')}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    {getText('ਰਾਏ ਦਿਓ', 'राय दें', 'Rate our service')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Professional Tools */}
        <Card className="medical-card mb-6">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              👨‍⚕️ {getText('ਪੇਸ਼ੇਵਰ ਟੂਲ', 'पेशेवर उपकरण', 'Professional Tools')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="cursor-pointer hover:shadow-lg transition-shadow border-indigo-200 dark:border-indigo-700"
                    onClick={() => onNavigate('chw-dashboard')}>
                <CardContent className="pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                      <User className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">
                        {getText('CHW ਡੈਸ਼ਬੋਰਡ', 'CHW डैशबोर्ड', 'CHW Dashboard')}
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-gray-300">
                        {getText('ਕਮਿਊਨਿਟੀ ਹੈਲਥ ਵਰਕਰ', 'समुदायिक स्वास्थ्य कार्यकर्ता', 'Community Health Worker')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-lg transition-shadow border-teal-200 dark:border-teal-700">
                <CardContent className="pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                      <Stethoscope className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">
                        {getText('ਡਾਕਟਰ ਪੈਨਲ', 'डॉक्टर पैनल', 'Doctor Panel')}
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-gray-300">
                        {getText('ਮਰੀਜ਼ ਇਤਿਹਾਸ ਦੇਖੋ', 'मरीज़ का इतिहास देखें', 'View patient history')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Voice Assistant Guide */}
        <Card className="medical-card mb-6 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-700">
          <CardContent className="pt-4">
            <div className="text-center">
              <h3 className="font-medium mb-2 flex items-center justify-center gap-2">
                🎤 {getText('ਵੌਇਸ ਅਸਿਸਟੈਂਟ', 'वॉयस असिस्टेंट', 'Voice Assistant')}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                {getText(
                  '"ਮੈਨੂੰ ਡਾਕਟਰ ਨਾਲ ਗੱਲ ਕਰਨੀ ਹੈ" ਕਹੋ',
                  '"मुझे डॉक्टर से बात करनी है" कहें',
                  'Say "I need to talk to a doctor"'
                )}
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {user.language === 'punjabi' && (
                  <>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      💬 "ਮੈਨੂੰ ਸਿਰ ਦਰਦ ਹੈ"
                    </div>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      🚨 "ਇਹ ਐਮਰਜੈਂਸੀ ਹੈ"
                    </div>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      💊 "ਮੇਰਾ ਨੁਸਖਾ ਦਿਖਾਓ"
                    </div>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      📅 "ਮੁਲਾਕਾਤ ਤਿਆਰ ਕਰੋ"
                    </div>
                  </>
                )}
                {user.language === 'hindi' && (
                  <>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      💬 "मुझे सिरदर्द है"
                    </div>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      🚨 "यह आपातकाल है"
                    </div>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      💊 "मेरा नुस्खा दिखाएं"
                    </div>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      📅 "अपॉइंटमेंट बुक करें"
                    </div>
                  </>
                )}
                {user.language === 'english' && (
                  <>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      💬 "I have a headache"
                    </div>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      🚨 "This is an emergency"
                    </div>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      💊 "Show my prescription"
                    </div>
                    <div className="p-2 bg-white dark:bg-gray-800 rounded border">
                      📅 "Book appointment"
                    </div>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Health Tips */}
        <Card className="medical-card mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <Clock className="w-4 h-4 text-green-600" />
              </div>
              {getText(
                'ਅੱਜ ਦੀ ਸਿਹਤ ਸਲਾਹ',
                'आज की स्वास्थ्य सलाह',
                'Today\'s Health Tip'
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              {getText(
                'ਦਿਨ ਵਿੱਚ ਘੱਟੋ ਘੱਟ 8 ਗਲਾਸ ਪਾਣੀ ਪੀਓ। ਪਾਣੀ ਸਰੀਰ ਦੇ ਸਾਰੇ ਕੰਮਾਂ ਲਈ ਜ਼ਰੂਰੀ ਹੈ।',
                'दिन में कम से कम 8 गिलास पानी पिएं। पानी शरीर के सभी कार्यों के लिए आवश्यक है।',
                'Drink at least 8 glasses of water daily. Water is essential for all body functions.'
              )}
            </p>
          </CardContent>
        </Card>

        {/* Settings */}
        <Card className="medical-card cursor-pointer hover:shadow-lg transition-shadow mb-6"
              onClick={() => onNavigate('settings')}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <h3 className="font-semibold">
                  {getText(
                    'ਸੈਟਿੰਗਜ਼',
                    'सेटिंग्स',
                    'Settings'
                  )}
                </h3>
                <p className="text-sm text-gray-600">
                  {getText(
                    'ਐਪ ਦੀਆਂ ਸੈਟਿੰਗਜ਼ ਅਤੇ ਪਸੰਦਾਂ',
                    'ऐप सेटिंग्स और पसंद',
                    'App settings and preferences'
                  )}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card className="emergency-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-red-800">
                  {getText(
                    'ਐਮਰਜੈਂਸੀ ਸੰਪਰਕ',
                    'आपातकालीन संपर्क',
                    'Emergency Contact'
                  )}
                </h3>
                <p className="text-sm text-red-600">
                  108 - {getText('ਐਮਬੂਲੈਂਸ', 'एम्बुलेंस', 'Ambulance')}
                </p>
              </div>
            </div>
            <Button 
              variant="destructive" 
              className="w-full"
              onClick={() => window.open('tel:108')}
            >
              {getText(
                'ਐਮਰਜੈਂਸੀ ਕਾਲ ਕਰੋ',
                'आपातकालीन कॉल करें',
                'Call Emergency'
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}