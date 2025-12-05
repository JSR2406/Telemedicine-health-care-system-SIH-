import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ArrowLeft, Phone, MapPin, AlertTriangle, Clock, Navigation, Siren } from 'lucide-react';

interface EmergencyScreenProps {
  userLanguage: 'punjabi' | 'hindi' | 'english';
  onBack: () => void;
  isOnline: boolean;
}

interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  type: 'ambulance' | 'police' | 'fire' | 'hospital' | 'poison';
  description: string;
}

export function EmergencyScreen({ userLanguage, onBack, isOnline }: EmergencyScreenProps) {
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [nearestHospital, setNearestHospital] = useState<string>('ਸਿਵਲ ਹਸਪਤਾਲ, ਅੰਮ੍ਰਿਤਸਰ');

  const emergencyContacts: EmergencyContact[] = [
    {
      id: '1',
      name: 'ਐਮਬੂਲੈਂਸ (Ambulance)',
      number: '108',
      type: 'ambulance',
      description: 'ਮੈਡੀਕਲ ਐਮਰਜੈਂਸੀ ਲਈ'
    },
    {
      id: '2',
      name: 'ਪੁਲਿਸ (Police)',
      number: '100',
      type: 'police',
      description: 'ਪੁਲਿਸ ਐਮਰਜੈਂਸੀ'
    },
    {
      id: '3',
      name: 'ਫਾਇਰ ਬ੍ਰਿਗੇਡ (Fire)',
      number: '101',
      type: 'fire',
      description: 'ਅੱਗ ਬੁਝਾਉਣ ਲਈ'
    },
    {
      id: '4',
      name: 'ਡਿਸਸਟਰ ਮੈਨੇਜਮੈਂਟ',
      number: '112',
      type: 'ambulance',
      description: 'ਸਾਰੀਆਂ ਐਮਰਜੈਂਸੀ'
    },
    {
      id: '5',
      name: 'ਪਾਇਜ਼ਨ ਹੈਲਪਲਾਇਨ',
      number: '1066',
      type: 'poison',
      description: 'ਜ਼ਹਿਰ ਪੀਣ ਸਮੇਂ'
    }
  ];

  const nearbyHospitals = [
    'ਸਿਵਲ ਹਸਪਤਾਲ, ਅੰਮ੍ਰਿਤਸਰ - 2.5 ਕਿਮੀ',
    'ਨੈਸ਼ਨਲ ਹਸਪਤਾਲ - 4.2 ਕਿਮੀ',
    'ਫਰਟੀਲਿਟੀ ਸੈਂਟਰ - 6.1 ਕਿਮੀ',
    'ਪ੍ਰਾਇਵੇਟ ਹਸਪਤਾਲ - 3.8 ਕਿਮੀ'
  ];

  const getEmergencyIcon = (type: string) => {
    switch (type) {
      case 'ambulance': return <Siren className="w-6 h-6" />;
      case 'police': return <AlertTriangle className="w-6 h-6" />;
      case 'fire': return <AlertTriangle className="w-6 h-6" />;
      case 'hospital': return <Phone className="w-6 h-6" />;
      case 'poison': return <Phone className="w-6 h-6" />;
      default: return <Phone className="w-6 h-6" />;
    }
  };

  const getEmergencyColor = (type: string) => {
    switch (type) {
      case 'ambulance': return 'bg-red-500 hover:bg-red-600';
      case 'police': return 'bg-blue-500 hover:bg-blue-600';
      case 'fire': return 'bg-orange-500 hover:bg-orange-600';
      case 'hospital': return 'bg-green-500 hover:bg-green-600';
      case 'poison': return 'bg-purple-500 hover:bg-purple-600';
      default: return 'bg-red-500 hover:bg-red-600';
    }
  };

  const handleEmergencyCall = (number: string) => {
    window.open(`tel:${number}`);
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          alert('ਲੋਕੇਸ਼ਨ ਪਤਾ ਨਹੀਂ ਕਰ ਸਕੇ');
        }
      );
    }
  };

  return (
    <div className="min-h-screen p-4 pt-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl text-red-600">🚨 ਐਮਰਜੈਂਸੀ ਸੇਵਾਵਾਂ</h1>
            <p className="text-gray-600 text-sm">
              ਤੁਰੰਤ ਮਦਦ ਲਈ ਸੰਪਰਕ ਕਰੋ
            </p>
          </div>
        </div>

        {/* Quick Emergency Call */}
        <Card className="mb-6 bg-red-50 border-red-200">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Siren className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-red-800 mb-2">ਮੈਡੀਕਲ ਐਮਰਜੈਂਸੀ</h2>
              <p className="text-red-700 mb-6">ਜੀਵਨ-ਮਰਨ ਦੀ ਸਥਿਤੀ ਵਿੱਚ ਤੁਰੰਤ ਕਾਲ ਕਰੋ</p>
              <Button 
                onClick={() => handleEmergencyCall('108')}
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white text-xl py-4 px-8"
              >
                📞 108 - ਐਮਬੂਲੈਂਸ ਬੁਲਾਓ
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contacts */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">ਸਾਰੀਆਂ ਐਮਰਜੈਂਸੀ ਨੰਬਰ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {emergencyContacts.map((contact) => (
              <Card key={contact.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${getEmergencyColor(contact.type)}`}>
                      {getEmergencyIcon(contact.type)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{contact.name}</h3>
                      <p className="text-sm text-gray-600">{contact.description}</p>
                      <p className="text-xl font-bold text-blue-600">{contact.number}</p>
                    </div>
                    <Button 
                      onClick={() => handleEmergencyCall(contact.number)}
                      className={`${getEmergencyColor(contact.type)} text-white`}
                    >
                      ਕਾਲ ਕਰੋ
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Location and Nearest Hospital */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                ਤੁਹਾਡੀ ਲੋਕੇਸ਼ਨ
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button 
                  onClick={getCurrentLocation}
                  variant="outline" 
                  className="w-full gap-2"
                >
                  <Navigation className="w-4 h-4" />
                  ਮੇਰੀ ਲੋਕੇਸ਼ਨ ਪਤਾ ਕਰੋ
                </Button>
                {location && (
                  <div className="p-3 bg-green-50 rounded-lg text-sm">
                    <p>ਲੈਟ: {location.lat.toFixed(4)}</p>
                    <p>ਲੌਂਗ: {location.lng.toFixed(4)}</p>
                  </div>
                )}
                {!isOnline && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm">
                    <p className="text-amber-800">
                      ਆਫਲਾਈਨ - GPS ਲੋਕੇਸ਼ਨ ਉਪਲਬਧ ਨਹੀਂ
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>ਨਜ਼ਦੀਕੀ ਹਸਪਤਾਲ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {nearbyHospitals.map((hospital, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm">{hospital}</span>
                    <Button size="sm" variant="outline">ਰਸਤਾ</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* First Aid Tips */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>ਪਹਿਲੀ ਸਹਾਇਤਾ (First Aid Tips)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold mb-2">🫀 ਦਿਲ ਦਾ ਦੌਰਾ</h4>
                <p className="text-sm text-gray-700">
                  • ਮਰੀਜ਼ ਨੂੰ ਬਿਠਾਓ<br/>
                  • ਤੁਰੰਤ 108 ਕਾਲ ਕਰੋ<br/>
                  • ਸਾਹ ਲੈਣ ਵਿੱਚ ਮਦਦ ਕਰੋ
                </p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <h4 className="font-semibold mb-2">🩸 ਖੂਨ ਵਗਣਾ</h4>
                <p className="text-sm text-gray-700">
                  • ਸਾਫ਼ ਕਪੜਾ ਦਬਾਓ<br/>
                  • ਜ਼ਖਮ ਨੂੰ ਉੱਚਾ ਰੱਖੋ<br/>
                  • ਤੁਰੰਤ ਡਾਕਟਰ ਕੋਲ ਜਾਓ
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold mb-2">🔥 ਜਲਣਾ</h4>
                <p className="text-sm text-gray-700">
                  • ਠੰਡੇ ਪਾਣੀ ਵਿੱਚ ਰੱਖੋ<br/>
                  • ਛਾਲੇ ਨਾ ਫੋੜੋ<br/>
                  • ਡਾਕਟਰੀ ਸਲਾਹ ਲਓ
                </p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-semibold mb-2">😵 ਬੇਹੋਸ਼ੀ</h4>
                <p className="text-sm text-gray-700">
                  • ਬਾਜੂ ਵਿੱਚ ਲਿਟਾਓ<br/>
                  • ਸਾਹ ਦੀ ਜਾਂਚ ਕਰੋ<br/>
                  • ਤੁਰੰਤ ਮਦਦ ਬੁਲਾਓ
                </p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold mb-2">🤢 ਜ਼ਹਿਰ</h4>
                <p className="text-sm text-gray-700">
                  • ਉਲਟੀ ਨਾ ਕਰਾਓ<br/>
                  • ਪਾਣੀ ਪਿਲਾਓ<br/>
                  • 1066 ਨੰਬਰ ਕਾਲ ਕਰੋ
                </p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <h4 className="font-semibold mb-2">🦴 ਹੱਡੀ ਟੁਟਣੀ</h4>
                <p className="text-sm text-gray-700">
                  • ਹਿਲਾਓ ਨਹੀਂ<br/>
                  • ਸਪਲਿੰਟ ਲਗਾਓ<br/>
                  • ਤੁਰੰਤ ਹਸਪਤਾਲ ਲੈ ਜਾਓ
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Important Notes */}
        <Card className="bg-orange-50 border-orange-200">
          <CardHeader>
            <CardTitle className="text-orange-800">⚠️ ਮਹੱਤਵਪੂਰਨ ਨੋਟ</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-orange-800 space-y-2 text-sm">
              <li>• ਐਮਰਜੈਂਸੀ ਵਿੱਚ ਘਬਰਾਓ ਨਹੀਂ, ਸ਼ਾਂਤ ਰਹੋ</li>
              <li>• ਸਹੀ ਜਾਣਕਾਰੀ ਦਿਓ - ਨਾਮ, ਪਤਾ, ਸਮੱਸਿਆ</li>
              <li>• ਫੋਨ ਬੰਦ ਨਾ ਕਰੋ ਜਦੋਂ ਤੱਕ ਆਪਰੇਟਰ ਨਾ ਕਹੇ</li>
              <li>• ਗਲਤ ਕਾਲ ਨਾ ਕਰੋ - ਇਹ ਕਾਨੂੰਨੀ ਅਪਰਾਧ ਹੈ</li>
              <li>• ਮੈਡੀਕਲ ਰਿਕਾਰਡ ਅਤੇ ID ਸਾਥ ਰੱਖੋ</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}