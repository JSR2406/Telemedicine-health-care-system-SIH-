import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Phone, Shield, Smartphone, Languages, MapPin, User, Heart } from 'lucide-react';
import { BackendStatusIndicator } from './backend-status-indicator';
import { User as UserType } from '../App';
import synergyLogo from 'figma:asset/74e3e248938fe8df802a8c0fac824035e6e17e2e.png';

interface EnhancedAuthScreenProps {
  onLogin: (user: UserType) => void;
  isOnline: boolean;
}

export function EnhancedAuthScreen({ onLogin, isOnline }: EnhancedAuthScreenProps) {
  const [step, setStep] = useState<'phone' | 'otp' | 'profile'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<'punjabi' | 'hindi' | 'english'>('punjabi');
  const [showProfile, setShowProfile] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [profileData, setProfileData] = useState({
    firstName: '',
    firstNamePunjabi: '',
    village: '',
    tehsil: '',
    district: 'Nabha',
    emergencyContact: '',
    hasSmartphone: true,
    ayushmanBharatId: ''
  });

  const getText = (punjabi: string, hindi: string, english: string) => {
    switch (selectedLanguage) {
      case 'punjabi': return punjabi;
      case 'hindi': return hindi;
      case 'english': return english;
    }
  };

  const handleSendOTP = async () => {
    if (phoneNumber.length === 10) {
      setIsLoading(true);
      setError(null);
      
      try {
        // Try to use backend authentication if available
        try {
          const backendModule = await import('../hooks/useBackendIntegration');
          if (backendModule.useAuthentication) {
            const { sendOTP } = backendModule.useAuthentication();
            const result = await sendOTP(phoneNumber, selectedLanguage);
            if (result.success) {
              setStep('otp');
            }
          } else {
            throw new Error('Backend not available');
          }
        } catch (backendError) {
          // Fallback to mock OTP
          await new Promise(resolve => setTimeout(resolve, 1000));
          setStep('otp');
        }
      } catch (error) {
        setError('Failed to send OTP. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length === 6) {
      setIsLoading(true);
      setError(null);
      
      try {
        // Try to use backend authentication if available
        try {
          const backendModule = await import('../hooks/useBackendIntegration');
          if (backendModule.useAuthentication) {
            const { verifyOTP } = backendModule.useAuthentication();
            const result = await verifyOTP(phoneNumber, otp, selectedLanguage);
            if (result.success) {
              if (result.is_new_user) {
                setStep('profile');
              } else {
                onLogin(result.user);
              }
            }
          } else {
            throw new Error('Backend not available');
          }
        } catch (backendError) {
          // Fallback to mock verification
          await new Promise(resolve => setTimeout(resolve, 1000));
          if (otp === '123456') {
            setStep('profile');
          } else {
            const mockUser: UserType = {
              id: 'mock_user_' + Math.random().toString(36).substr(2, 9),
              name: 'Mock User',
              phone: phoneNumber,
              language: selectedLanguage,
              familyMembers: []
            };
            onLogin(mockUser);
          }
        }
      } catch (error) {
        setError('Invalid OTP. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleCompleteProfile = async () => {
    setIsLoading(true);
    
    try {
      // Try to register with backend if available
      try {
        const backendModule = await import('../hooks/useBackendIntegration');
        // Backend registration logic would go here
      } catch (backendError) {
        console.warn('Backend registration not available, using mock');
      }
      
      // Create user profile
      const newUser: UserType = {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        name: profileData.firstName,
        phone: phoneNumber,
        language: selectedLanguage,
        aadharId: profileData.ayushmanBharatId,
        abhaId: profileData.ayushmanBharatId,
        familyMembers: []
      };
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      onLogin(newUser);
    } catch (error) {
      setError('Failed to create profile. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderPhoneStep = () => (
    <Card className="w-full max-w-md mx-auto medical-card">
      <CardHeader className="text-center space-y-4">
        <div className="mx-auto w-24 h-24 bg-white rounded-2xl flex items-center justify-center p-2 shadow-lg border-2 border-synergy-primary/20">
          <img 
            src={synergyLogo} 
            alt="Synergy Logo" 
            className="w-full h-full object-contain"
          />
        </div>
        <CardTitle className="text-2xl text-synergy-primary">
          {getText('ਗ੍ਰਾਮੀਣ ਸਵਾਸਥ੍ਯ ਕਨੈਕਟ', 'ग्रामीण स्वास्थ्य कनेक्ट', 'Gramin Swasthya Connect')}
        </CardTitle>
        <CardDescription className="text-synergy-secondary">
          {getText(
            'ਪੰਜਾਬ ਦੇ ਪਿੰਡਾਂ ਲਈ ਸਿਹਤ ਸੇਵਾ',
            'पंजाब के गांवों के लिए स्वास्थ्य सेवा',
            'Healthcare for Rural Punjab'
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <Languages className="h-4 w-4" />
              {getText('ਭਾਸ਼ਾ ਚੁਣੋ', 'भाषा चुनें', 'Choose Language')}
            </label>
            <Select value={selectedLanguage} onValueChange={(value: any) => setSelectedLanguage(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="punjabi">ਪੰਜਾਬੀ</SelectItem>
                <SelectItem value="hindi">हिंदी</SelectItem>
                <SelectItem value="english">English</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              {getText('ਮੋਬਾਈਲ ਨੰਬਰ', 'मोबाइल नंबर', 'Mobile Number')}
            </label>
            <div className="flex">
              <div className="px-3 py-2 bg-muted border border-r-0 rounded-l-md text-sm">+91</div>
              <Input
                type="tel"
                placeholder={getText('੧੦ ਅੰਕ ਦਾ ਨੰਬਰ', '10 अंक का नंबर', '10 digit number')}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.slice(0, 10))}
                className="rounded-l-none"
                maxLength={10}
              />
            </div>
          </div>
        </div>

        <Button 
          onClick={handleSendOTP} 
          className="w-full h-12 text-lg bg-synergy-primary hover:bg-synergy-primary/90 text-white"
          disabled={phoneNumber.length !== 10 || isLoading}
        >
          <Shield className="mr-2 h-5 w-5" />
          {isLoading 
            ? getText('ਭੇਜ ਰਿਹਾ ਹੈ...', 'भेज रहा है...', 'Sending...')
            : getText('OTP ਭੇਜੋ', 'OTP भेजें', 'Send OTP')
          }
        </Button>

        {error && (
          <p className="text-sm text-red-600 text-center">{error}</p>
        )}

        <div className="text-center">
          <BackendStatusIndicator className="justify-center" />
        </div>
      </CardContent>
    </Card>
  );

  const renderOTPStep = () => (
    <Card className="w-full max-w-md mx-auto medical-card">
      <CardHeader className="text-center">
        <CardTitle>
          {getText('OTP ਦਾਖਲ ਕਰੋ', 'OTP दर्ज करें', 'Enter OTP')}
        </CardTitle>
        <CardDescription>
          {getText(
            `+91 ${phoneNumber} ਨੂੰ ਭੇਜਿਆ ਗਿਆ`,
            `+91 ${phoneNumber} को भेजा गया`,
            `Sent to +91 ${phoneNumber}`
          )}
        </CardDescription>
        <p className="text-sm text-gray-500">
          {getText('ਟੈਸਟ ਲਈ: 123456', 'टेस्ट के लिए: 123456', 'For testing: 123456')}
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Input
            type="text"
            placeholder={getText('6 ਅੰਕ ਦਾ OTP', '6 अंक का OTP', '6 digit OTP')}
            value={otp}
            onChange={(e) => setOtp(e.target.value.slice(0, 6))}
            className="text-center text-2xl tracking-widest"
            maxLength={6}
          />
        </div>

        <Button 
          onClick={handleVerifyOTP} 
          className="w-full h-12 text-lg bg-synergy-primary hover:bg-synergy-primary/90 text-white"
          disabled={otp.length !== 6 || isLoading}
        >
          {isLoading 
            ? getText('ਜਾਂਚ ਰਿਹਾ ਹੈ...', 'जांच रहा है...', 'Verifying...')
            : getText('ਦਾਖਲ ਹੋਵੋ', 'प्रवेश करें', 'Login')
          }
        </Button>

        <Button 
          variant="ghost" 
          onClick={() => setStep('phone')}
          className="w-full"
        >
          {getText('ਵਾਪਸ ਜਾਓ', 'वापस जाएं', 'Go Back')}
        </Button>

        {error && (
          <p className="text-sm text-red-600 text-center">{error}</p>
        )}
      </CardContent>
    </Card>
  );

  const renderProfileStep = () => (
    <Card className="w-full max-w-lg mx-auto medical-card">
      <CardHeader className="text-center">
        <CardTitle>
          {getText('ਪ੍ਰੋਫਾਈਲ ਬਣਾਓ', 'प्रोफाइल बनाएं', 'Create Profile')}
        </CardTitle>
        <CardDescription>
          {getText(
            'ਬਿਹਤਰ ਸੇਵਾ ਲਈ ਜਾਣਕਾਰੀ ਭਰੋ',
            'बेहतर सेवा के लिए जानकारी भरें',
            'Fill information for better service'
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4" />
              {getText('ਨਾਮ (ਅੰਗਰੇਜ਼ੀ)', 'नाम (अंग्रेजी)', 'Name (English)')}
            </label>
            <Input
              value={profileData.firstName}
              onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
              placeholder={getText('ਰਾਜਵੀਰ ਸਿੰਘ', 'राजवीर सिंह', 'Rajvir Singh')}
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4" />
              {getText('ਨਾਮ (ਪੰਜਾਬੀ)', 'नाम (पंजाबी)', 'Name (Punjabi)')}
            </label>
            <Input
              value={profileData.firstNamePunjabi}
              onChange={(e) => setProfileData(prev => ({ ...prev, firstNamePunjabi: e.target.value }))}
              placeholder="ਰਾਜਵੀਰ ਸਿੰਘ"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4" />
              {getText('ਪਿੰਡ', 'गांव', 'Village')}
            </label>
            <Input
              value={profileData.village}
              onChange={(e) => setProfileData(prev => ({ ...prev, village: e.target.value }))}
              placeholder={getText('ਪਿੰਡ ਦਾ ਨਾਮ', 'गांव का नाम', 'Village name')}
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4" />
              {getText('ਤਹਿਸੀਲ', 'तहसील', 'Tehsil')}
            </label>
            <Input
              value={profileData.tehsil}
              onChange={(e) => setProfileData(prev => ({ ...prev, tehsil: e.target.value }))}
              placeholder={getText('ਨਾਭਾ', 'नाभा', 'Nabha')}
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4" />
              {getText('ਐਮਰਜੈਂਸੀ ਨੰਬਰ', 'आपातकालीन नंबर', 'Emergency Contact')}
            </label>
            <Input
              type="tel"
              value={profileData.emergencyContact}
              onChange={(e) => setProfileData(prev => ({ ...prev, emergencyContact: e.target.value }))}
              placeholder="+91 98765 43210"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4" />
              {getText('ਆਯੁਸ਼ਮਾਨ ਭਾਰਤ ID', 'आयुष्मान भारत ID', 'Ayushman Bharat ID')}
            </label>
            <Input
              value={profileData.ayushmanBharatId}
              onChange={(e) => setProfileData(prev => ({ ...prev, ayushmanBharatId: e.target.value }))}
              placeholder={getText('ਵਿਕਲਪਿਕ', 'वैकल्पिक', 'Optional')}
            />
          </div>
        </div>

        <Button 
          onClick={handleCompleteProfile} 
          className="w-full h-12 text-lg bg-synergy-primary hover:bg-synergy-primary/90 text-white"
          disabled={!profileData.firstName || !profileData.village || isLoading}
        >
          <Smartphone className="mr-2 h-5 w-5" />
          {isLoading 
            ? getText('ਬਣਾ ਰਿਹਾ ਹੈ...', 'बना रहा है...', 'Creating...')
            : getText('ਪ੍ਰੋਫਾਈਲ ਬਣਾਓ', 'प्रोफाइल बनाएं', 'Create Profile')
          }
        </Button>

        {error && (
          <p className="text-sm text-red-600 text-center">{error}</p>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-4 medical-pattern">
      <div className="w-full">
        {step === 'phone' && renderPhoneStep()}
        {step === 'otp' && renderOTPStep()}
        {step === 'profile' && renderProfileStep()}
      </div>
    </div>
  );
}