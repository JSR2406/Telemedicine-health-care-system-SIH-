import React, { useState, useCallback } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { ArrowLeft, User, Bell, Shield, Download, Trash, Moon, Sun, Languages, Check } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../App';
import synergyLogo from 'figma:asset/8a3238af59ad77e3e19960deb6f484b06829a7f7.png';

interface SettingsScreenProps {
  user: User;
  onUserUpdate: (user: User) => void;
  onBack: () => void;
  onThemeToggle: (isDark: boolean) => void;
  isDarkMode: boolean;
  isOnline: boolean;
}

export function SettingsScreen({ user, onUserUpdate, onBack, onThemeToggle, isDarkMode, isOnline }: SettingsScreenProps) {
  const [editingProfile, setEditingProfile] = useState(false);
  const [tempUser, setTempUser] = useState(user);
  const [notifications, setNotifications] = useState({
    appointments: true,
    medications: true,
    healthTips: false,
    emergencyAlerts: true
  });

  const [dataSync, setDataSync] = useState(true);

  // Language text helper
  const getText = useCallback((punjabi: string, hindi: string, english: string) => {
    switch (user.language) {
      case 'punjabi': return punjabi;
      case 'hindi': return hindi;
      case 'english': return english;
      default: return english;
    }
  }, [user.language]);

  const handleProfileSave = () => {
    onUserUpdate(tempUser);
    setEditingProfile(false);
  };

  const handleProfileCancel = () => {
    setTempUser(user);
    setEditingProfile(false);
  };

  const handleDataExport = () => {
    alert(getText(
      'ਤੁਹਾਡਾ ਡੇਟਾ ਡਾਊਨਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
      'आपका डेटा डाउनलोड हो रहा है...',
      'Your data is being downloaded...'
    ));
  };

  const handleDataClear = () => {
    if (confirm(getText(
      'ਕੀ ਤੁਸੀਂ ਸੱਚਮੁੱਚ ਸਾਰਾ ਡੇਟਾ ਮਿਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ?',
      'क्या आप वास्तव में सारा डेटा मिटाना चाहते हैं?',
      'Do you really want to delete all data?'
    ))) {
      alert(getText(
        'ਸਾਰਾ ਡੇਟਾ ਮਿਟਾ ਦਿੱਤਾ ਗਿਆ',
        'सारा डेटा मिटा दिया गया',
        'All data has been deleted'
      ));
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
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md border border-blue-100 mr-2">
            <img 
              src={synergyLogo} 
              alt="Gramin Swasthya Connect" 
              className="w-8 h-8 object-contain"
            />
          </div>
          <div>
            <h1 className="text-xl">
              {getText('ਸੈਟਿੰਗਜ਼', 'सेटिंग्स', 'Settings')}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {getText(
                'ਆਪਣੀ ਪਸੰਦਾਂ ਸੰਭਾਲੋ',
                'अपनी पसंद प्रबंधित करें',
                'Manage your preferences'
              )}
            </p>
          </div>
        </div>

        {/* Quick Language Switcher */}
        <Card className="medical-card mb-6 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border-purple-200 dark:border-purple-700">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Languages className="w-5 h-5" />
              {getText('ਭਾਸ਼ਾ ਤਬਦੀਲ ਕਰੋ', 'भाषा बदलें', 'Change Language')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant={user.language === 'punjabi' ? 'default' : 'outline'}
                onClick={() => {
                  onUserUpdate({...user, language: 'punjabi'});
                  toast('ਭਾਸ਼ਾ ਪੰਜਾਬੀ ਵਿੱਚ ਬਦਲ ਗਈ', {
                    icon: <Check className="w-4 h-4" />,
                  });
                }}
                className="text-sm"
              >
                ਪੰਜਾਬੀ
              </Button>
              <Button
                variant={user.language === 'hindi' ? 'default' : 'outline'}
                onClick={() => {
                  onUserUpdate({...user, language: 'hindi'});
                  toast('भाषा हिंदी में बदल गई', {
                    icon: <Check className="w-4 h-4" />,
                  });
                }}
                className="text-sm"
              >
                हिंदी
              </Button>
              <Button
                variant={user.language === 'english' ? 'default' : 'outline'}
                onClick={() => {
                  onUserUpdate({...user, language: 'english'});
                  toast('Language changed to English', {
                    icon: <Check className="w-4 h-4" />,
                  });
                }}
                className="text-sm"
              >
                English
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Profile Settings */}
        <Card className="medical-card mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5" />
              {getText('ਪ੍ਰੋਫਾਇਲ ਜਾਣਕਾਰੀ', 'प्रोफाइल जानकारी', 'Profile Information')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {editingProfile ? (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {getText('ਨਾਮ', 'नाम', 'Name')}
                  </label>
                  <Input
                    value={tempUser.name}
                    onChange={(e) => setTempUser({...tempUser, name: e.target.value})}
                    placeholder={getText('ਆਪਣਾ ਨਾਮ ਦਾਖਲ ਕਰੋ', 'अपना नाम दर्ज करें', 'Enter your name')}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {getText('ਫੋਨ ਨੰਬਰ', 'फोन नंबर', 'Phone Number')}
                  </label>
                  <Input
                    value={tempUser.phone}
                    onChange={(e) => setTempUser({...tempUser, phone: e.target.value})}
                    placeholder={getText('ਫੋਨ ਨੰਬਰ', 'फोन नंबर', 'Phone number')}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">
                    {getText('ਭਾਸ਼ਾ', 'भाषा', 'Language')}
                  </label>
                  <Select 
                    value={tempUser.language} 
                    onValueChange={(value) => setTempUser({...tempUser, language: value as any})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="punjabi">ਪੰਜਾਬੀ (Punjabi)</SelectItem>
                      <SelectItem value="hindi">हिंदी (Hindi)</SelectItem>
                      <SelectItem value="english">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleProfileSave} className="flex-1">
                    {getText('ਸੇਵ ਕਰੋ', 'सेव करें', 'Save')}
                  </Button>
                  <Button variant="outline" onClick={handleProfileCancel} className="flex-1">
                    {getText('ਰੱਦ ਕਰੋ', 'रद्द करें', 'Cancel')}
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                      {getText('ਨਾਮ', 'नाम', 'Name')}
                    </label>
                    <p className="font-medium">{user.name}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                      {getText('ਫੋਨ', 'फोन', 'Phone')}
                    </label>
                    <p className="font-medium">{user.phone}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-300">
                      {getText('ਭਾਸ਼ਾ', 'भाषा', 'Language')}
                    </label>
                    <p className="font-medium">
                      {user.language === 'punjabi' ? 'ਪੰਜਾਬੀ' : 
                       user.language === 'hindi' ? 'हिंदी' : 'English'}
                    </p>
                  </div>
                </div>
                <Button onClick={() => setEditingProfile(true)} className="w-full">
                  {getText('ਸੰਪਾਦਿਤ ਕਰੋ', 'संपादित करें', 'Edit')}
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="medical-card mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              {getText('ਸੂਚਨਾ ਸੈਟਿੰਗਜ਼', 'सूचना सेटिंग्स', 'Notification Settings')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">
                  {getText('ਮੁਲਾਕਾਤ ਰਿਮਾਈਂਡਰ', 'अपॉइंटमेंट रिमाइंडर', 'Appointment Reminders')}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {getText('ਮੁਲਾਕਾਤ ਤੋਂ ਪਹਿਲਾਂ ਯਾਦ ਦਿਵਾਉਣਾ', 'अपॉइंटमेंट से पहले याद दिलाना', 'Remind before appointments')}
                </p>
              </div>
              <Switch
                checked={notifications.appointments}
                onCheckedChange={(checked) => setNotifications({...notifications, appointments: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">
                  {getText('ਦਵਾਈ ਰਿਮਾਈਂਡਰ', 'दवा रिमाइंडर', 'Medicine Reminders')}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {getText('ਦਵਾਈ ਲੈਣ ਦਾ ਸਮਾਂ', 'दवा लेने का समय', 'Medicine time alerts')}
                </p>
              </div>
              <Switch
                checked={notifications.medications}
                onCheckedChange={(checked) => setNotifications({...notifications, medications: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">
                  {getText('ਸਿਹਤ ਸੁਝਾਅ', 'स्वास्थ्य सुझाव', 'Health Tips')}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {getText('ਰੋਜ਼ਾਨਾ ਸਿਹਤ ਸਲਾਹ', 'दैनिक स्वास्थ्य सलाह', 'Daily health advice')}
                </p>
              </div>
              <Switch
                checked={notifications.healthTips}
                onCheckedChange={(checked) => setNotifications({...notifications, healthTips: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">
                  {getText('ਐਮਰਜੈਂਸੀ ਅਲਰਟ', 'आपातकालीन अलर्ट', 'Emergency Alerts')}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {getText('ਜ਼ਰੂਰੀ ਸਿਹਤ ਚੇਤਾਵਨੀ', 'आवश्यक स्वास्थ्य चेतावनी', 'Critical health warnings')}
                </p>
              </div>
              <Switch
                checked={notifications.emergencyAlerts}
                onCheckedChange={(checked) => setNotifications({...notifications, emergencyAlerts: checked})}
              />
            </div>
          </CardContent>
        </Card>

        {/* App Preferences */}
        <Card className="medical-card mb-6">
          <CardHeader>
            <CardTitle>
              {getText('ਐਪ ਪਸੰਦਾਂ', 'ऐप प्राथमिकताएं', 'App Preferences')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                <div>
                  <p className="font-medium">
                    {getText('ਡਾਰਕ ਮੋਡ', 'डार्क मोड', 'Dark Mode')}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {getText('ਰਾਤ ਦੇ ਸਮੇਂ ਲਈ ਬਿਹਤਰ', 'रात के समय के लिए बेहतर', 'Better for nighttime')}
                  </p>
                </div>
              </div>
              <Switch
                checked={isDarkMode}
                onCheckedChange={onThemeToggle}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">
                  {getText('ਆਟੋ ਸਿੰਕ', 'ऑटो सिंक', 'Auto Sync')}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {getText('ਆਨਲਾਈਨ ਆਉਣ ਤੇ ਡੇਟਾ ਸਿੰਕ', 'ऑनलाइन आने पर डेटा सिंक', 'Sync data when online')}
                </p>
              </div>
              <Switch
                checked={dataSync}
                onCheckedChange={setDataSync}
              />
            </div>

            {!isOnline && (
              <div className="p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-lg">
                <p className="text-amber-800 dark:text-amber-300 text-sm">
                  {getText(
                    'ਆਫਲਾਈਨ ਮੋਡ - ਸੈਟਿੰਗਜ਼ ਆਨਲਾਈਨ ਆਉਣ ਤੇ ਸਿੰਕ ਹੋਣਗੀਆਂ',
                    'ऑफ़लाइन मोड - सेटिंग्स ऑनलाइन आने पर सिंक होंगी',
                    'Offline mode - Settings will sync when online'
                  )}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card className="medical-card mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              {getText('ਪ੍ਰਾਇਵੇਸੀ ਅਤੇ ਸੁਰੱਖਿਆ', 'गोपनीयता और सुरक्षा', 'Privacy & Security')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="font-medium mb-2">
                {getText('ਡੇਟਾ ਸੁਰੱਖਿਆ', 'डेटा सुरक्षा', 'Data Security')}
              </h4>
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                {getText(
                  'ਤੁਹਾਡਾ ਸਾਰਾ ਮੈਡੀਕਲ ਡੇਟਾ ਐਨਕ੍ਰਿਪਟ ਅਤੇ ਸੁਰੱਖਿਤ ਹੈ। ਸਿਰਫ਼ ਤੁਸੀਂ ਅਤੇ ਤੁਹਾਡੇ ਡਾਕਟਰ ਇਸ ਨੂੰ ਦੇਖ ਸਕਦੇ ਹੋ।',
                  'आपका सारा मेडिकल डेटा एन्क्रिप्टेड और सुरक्षित है। केवल आप और आपके डॉक्टर इसे देख सकते हैं।',
                  'All your medical data is encrypted and secure. Only you and your doctors can access it.'
                )}
              </p>
              <Button variant="outline" size="sm">
                {getText('ਪ੍ਰਾਇਵੇਸੀ ਪਾਲਿਸੀ ਪੜ੍ਹੋ', 'गोपनीयता नीति पढ़ें', 'Read Privacy Policy')}
              </Button>
            </div>

            <div className="space-y-3">
              <Button variant="outline" className="w-full gap-2" onClick={handleDataExport}>
                <Download className="w-4 h-4" />
                {getText('ਮੇਰਾ ਡੇਟਾ ਡਾਊਨਲੋਡ ਕਰੋ', 'मेरा डेटा डाउनलोड करें', 'Download My Data')}
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full gap-2 text-red-600 border-red-200 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20"
                onClick={handleDataClear}
              >
                <Trash className="w-4 h-4" />
                {getText('ਸਾਰਾ ਡੇਟਾ ਮਿਟਾਓ', 'सारा डेटा मिटाएं', 'Delete All Data')}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* App Information */}
        <Card className="medical-card">
          <CardHeader>
            <CardTitle>
              {getText('ਐਪ ਜਾਣਕਾਰੀ', 'ऐप जानकारी', 'App Information')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">
                {getText('ਵਰਜ਼ਨ', 'संस्करण', 'Version')}
              </span>
              <span>1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">
                {getText('ਆਖਰੀ ਅਪਡੇਟ', 'अंतिम अपडेट', 'Last Update')}
              </span>
              <span>
                {getText('15 ਦਸੰਬਰ 2024', '15 दिसंबर 2024', 'December 15, 2024')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">
                {getText('ਡੇਟਾ ਸਾਈਜ਼', 'डेटा साइज़', 'Data Size')}
              </span>
              <span>2.4 MB</span>
            </div>
            
            <div className="pt-4 space-y-2">
              <Button variant="outline" className="w-full">
                {getText('ਸਹਾਇਤਾ ਅਤੇ ਸਹਾਇਕ', 'सहायता और समर्थन', 'Help & Support')}
              </Button>
              <Button variant="outline" className="w-full">
                {getText('ਫੀਡਬੈਕ ਭੇਜੋ', 'फीडबैक भेजें', 'Send Feedback')}
              </Button>
              <Button variant="outline" className="w-full">
                {getText('ਰੇਟਿੰਗ ਦਿਓ', 'रेटिंग दें', 'Rate App')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}