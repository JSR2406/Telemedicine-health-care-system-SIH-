import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Smartphone, User, Globe } from 'lucide-react';
import type { User } from '../App';
import synergyLogo from 'figma:asset/74e3e248938fe8df802a8c0fac824035e6e17e2e.png';

interface AuthScreenProps {
  onLogin: (user: User) => void;
  isOnline: boolean;
}

export function AuthScreen({ onLogin, isOnline }: AuthScreenProps) {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [language, setLanguage] = useState<'punjabi' | 'hindi' | 'english'>('punjabi');
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const userData: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || 'ਮਰੀਜ਼ (Patient)',
      phone,
      language
    };
    
    onLogin(userData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 pt-16">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-24 h-24 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-lg border-2 border-synergy-primary/20 p-2">
            <img 
              src={synergyLogo} 
              alt="Synergy Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <CardTitle className="text-xl text-synergy-primary">
            {language === 'punjabi' ? 'ਗ੍ਰਾਮੀਣ ਸਿਹਤ ਕਨੈਕਟ' : 
             language === 'hindi' ? 'ग्रामीण स्वास्थ्य कनेक्ट' : 'Gramin Swasthya Connect'}
          </CardTitle>
          <p className="text-gray-600">
            {language === 'punjabi' ? 'ਪੰਜਾਬ ਦੇ ਪਿੰਡਾਂ ਲਈ ਟੈਲੀਮੈਡਿਸਿਨ' : 
             language === 'hindi' ? 'पंजाब के गांवों के लिए टेलीमेडिसिन' : 
             'Telemedicine for Rural Punjab'}
          </p>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                {language === 'punjabi' ? 'ਭਾਸ਼ਾ (Language)' : 
                 language === 'hindi' ? 'भाषा' : 'Language'}
              </label>
              <Select value={language} onValueChange={(value) => setLanguage(value as any)}>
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

            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <Smartphone className="w-4 h-4" />
                {language === 'punjabi' ? 'ਫੋਨ ਨੰਬਰ' : 
                 language === 'hindi' ? 'फोन नंबर' : 'Phone Number'}
              </label>
              <Input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>

            {!isLogin && (
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {language === 'punjabi' ? 'ਨਾਮ' : 
                   language === 'hindi' ? 'नाम' : 'Name'}
                </label>
                <Input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={language === 'punjabi' ? 'ਆਪਣਾ ਨਾਮ ਦਾਖਲ ਕਰੋ' : 
                              language === 'hindi' ? 'अपना नाम दर्ज करें' : 'Enter your name'}
                />
              </div>
            )}

            <Button type="submit" className="w-full synergy-button" disabled={!phone.trim()}>
              {isLogin ? 
                (language === 'punjabi' ? 'ਲਾਗਇਨ (Login)' : 
                 language === 'hindi' ? 'लॉगिन' : 'Login') :
                (language === 'punjabi' ? 'ਰਜਿਸਟਰ (Register)' : 
                 language === 'hindi' ? 'पंजीकरण' : 'Register')
              }
            </Button>

            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="w-full text-center text-synergy-primary hover:underline"
            >
              {isLogin ? 
                (language === 'punjabi' ? 'ਨਵਾਂ ਖਾਤਾ ਬਣਾਓ' : 
                 language === 'hindi' ? 'नया खाता बनाएं' : 'Create new account') :
                (language === 'punjabi' ? 'ਪਹਿਲਾਂ ਤੋਂ ਖਾਤਾ ਹੈ? ਲਾਗਇਨ ਕਰੋ' : 
                 language === 'hindi' ? 'पहले से खाता है? लॉगिन करें' : 'Already have account? Login')
              }
            </button>

            {!isOnline && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-amber-800 text-sm">
                  {language === 'punjabi' ? 'ਆਫਲਾਈਨ ਮੋਡ - ਸਿਰਫ਼ ਸਥਾਨਕ ਡੇਟਾ ਦਿਖਾਇਆ ਜਾਵੇਗਾ' : 
                   language === 'hindi' ? 'ऑफलाइन मोड - केवल स्थानीय डेटा दिखाया जाएगा' : 
                   'Offline Mode - Only local data will be shown'}
                </p>
              </div>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}