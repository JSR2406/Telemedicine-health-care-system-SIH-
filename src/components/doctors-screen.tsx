import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Star, Clock, Languages, Video, MessageCircle } from 'lucide-react';
import type { Doctor } from '../App';

interface DoctorsScreenProps {
  doctors: Doctor[];
  symptoms: string;
  onDoctorSelect: (doctor: Doctor) => void;
  onBack: () => void;
  isOnline: boolean;
  userLanguage?: 'punjabi' | 'hindi' | 'english';
}

const translations = {
  punjabi: {
    title: 'ਡਾਕਟਰ ਚੁਣੋ',
    subtitle: 'ਤੁਹਾਡੇ ਲੱਛਣਾਂ ਲਈ ਉਪਲਬਧ ਡਾਕਟਰ',
    yourSymptoms: 'ਤੁਹਾਡੇ ਲੱਛਣ:',
    all: 'ਸਾਰੇ',
    available: 'ਉਪਲਬਧ',
    offline: 'ਆਫਲਾਈਨ',
    offlineMode: 'ਆਫਲਾਈਨ ਮੋਡ',
    offlineNotice: 'ਇੰਟਰਨੈੱਟ ਨਹੀਂ ਹੈ। ਤੁਸੀਂ ਡਾਕਟਰ ਦੀ ਜਾਣਕਾਰੀ ਦੇਖ ਸਕਦੇ ਹੋ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਸੰਪਰਕ ਕਰਨ ਲਈ ਸੇਵ ਕਰ ਸਕਦੇ ਹੋ।',
    videoCall: 'ਵੀਡੀਓ ਕਾਲ',
    chat: 'ਚੈਟ',
    contactLater: 'ਬਾਅਦ ਵਿੱਚ ਸੰਪਰਕ ਕਰੋ',
    busy: 'ਵਿਅਸਤ',
    savedMessage: 'ਡਾਕਟਰ ਦੀ ਜਾਣਕਾਰੀ ਸੇਵ ਕੀਤੀ ਗਈ। ਇੰਟਰਨੈੱਟ ਆਉਣ ਤੇ ਸੰਪਰਕ ਕਰੋ।',
    noDoctorsAvailable: 'ਕੋਈ ਡਾਕਟਰ ਫਿਲਹਾਲ ਉਪਲਬਧ ਨਹੀਂ',
    noDoctorsFound: 'ਕੋਈ ਡਾਕਟਰ ਨਹੀਂ ਮਿਲਿਆ',
    showAllDoctors: 'ਸਾਰੇ ਡਾਕਟਰ ਦਿਖਾਓ'
  },
  hindi: {
    title: 'डॉक्टर चुनें',
    subtitle: 'आपके लक्षणों के लिए उपलब्ध डॉक्टर',
    yourSymptoms: 'आपके लक्षण:',
    all: 'सभी',
    available: 'उपलब्ध',
    offline: 'ऑफलाइन',
    offlineMode: 'ऑफलाइन मोड',
    offlineNotice: 'इंटरनेट नहीं है। आप डॉक्टर की जानकारी देख सकते हैं और बाद में संपर्क करने के लिए सेव कर सकते हैं।',
    videoCall: 'वीडियो कॉल',
    chat: 'चैट',
    contactLater: 'बाद में संपर्क करें',
    busy: 'व्यस्त',
    savedMessage: 'डॉक्टर की जानकारी सेव की गई। इंटरनेट आने पर संपर्क करें।',
    noDoctorsAvailable: 'कोई डॉक्टर फिलहाल उपलब्ध नहीं',
    noDoctorsFound: 'कोई डॉक्टर नहीं मिला',
    showAllDoctors: 'सभी डॉक्टर दिखाएं'
  },
  english: {
    title: 'Select Doctor',
    subtitle: 'Available doctors for your symptoms',
    yourSymptoms: 'Your Symptoms:',
    all: 'All',
    available: 'Available',
    offline: 'Offline',
    offlineMode: 'Offline Mode',
    offlineNotice: 'No internet connection. You can view doctor information and save for later contact.',
    videoCall: 'Video Call',
    chat: 'Chat',
    contactLater: 'Contact Later',
    busy: 'Busy',
    savedMessage: 'Doctor information saved. Contact when internet is available.',
    noDoctorsAvailable: 'No doctors currently available',
    noDoctorsFound: 'No doctors found',
    showAllDoctors: 'Show All Doctors'
  }
};

export function DoctorsScreen({ doctors, symptoms, onDoctorSelect, onBack, isOnline, userLanguage = 'english' }: DoctorsScreenProps) {
  const [filter, setFilter] = useState<'all' | 'available' | 'offline'>('all');
  
  const t = translations[userLanguage];

  const filteredDoctors = doctors.filter(doctor => {
    if (filter === 'available') return doctor.available && isOnline;
    if (filter === 'offline') return !isOnline;
    return true;
  });

  const getAvailabilityText = (available: boolean) => {
    if (!isOnline) return t.offlineMode;
    return available ? t.available : t.busy;
  };

  const getAvailabilityColor = (available: boolean) => {
    if (!isOnline) return 'bg-gray-100 text-gray-600';
    return available ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600';
  };

  return (
    <div className="min-h-screen p-4 pt-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl">{t.title}</h1>
            <p className="text-gray-600 text-sm">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Symptoms Summary */}
        <Card className="mb-6 bg-blue-50 border-blue-200">
          <CardContent className="pt-4">
            <h3 className="font-semibold mb-2">{t.yourSymptoms}</h3>
            <p className="text-gray-700">{symptoms}</p>
          </CardContent>
        </Card>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6">
          <Button 
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            {t.all}
          </Button>
          <Button 
            variant={filter === 'available' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('available')}
            disabled={!isOnline}
          >
            {t.available}
          </Button>
          {!isOnline && (
            <Button 
              variant={filter === 'offline' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('offline')}
            >
              {t.offline}
            </Button>
          )}
        </div>

        {/* Offline Notice */}
        {!isOnline && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <h3 className="font-semibold text-amber-800 mb-2">{t.offlineMode}</h3>
            <p className="text-amber-700 text-sm">
              {t.offlineNotice}
            </p>
          </div>
        )}

        {/* Doctors List */}
        <div className="space-y-4">
          {filteredDoctors.map((doctor) => (
            <Card key={doctor.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  {/* Doctor Image */}
                  <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-200">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Doctor Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{doctor.name}</h3>
                        <p className="text-gray-600">{doctor.specialty}</p>
                      </div>
                      <Badge 
                        className={getAvailabilityColor(doctor.available)}
                        variant="secondary"
                      >
                        {getAvailabilityText(doctor.available)}
                      </Badge>
                    </div>

                    {/* Rating and Experience */}
                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{doctor.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{doctor.experience}</span>
                      </div>
                    </div>

                    {/* Languages */}
                    <div className="flex items-center gap-2 mb-4">
                      <Languages className="w-4 h-4 text-gray-400" />
                      <div className="flex gap-1">
                        {doctor.languages.map(lang => (
                          <Badge key={lang} variant="outline" className="text-xs">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      {isOnline && doctor.available ? (
                        <>
                          <Button 
                            onClick={() => onDoctorSelect(doctor)}
                            className="gap-2"
                          >
                            <Video className="w-4 h-4" />
                            {t.videoCall}
                          </Button>
                          <Button 
                            variant="outline"
                            onClick={() => onDoctorSelect(doctor)}
                            className="gap-2"
                          >
                            <MessageCircle className="w-4 h-4" />
                            {t.chat}
                          </Button>
                        </>
                      ) : (
                        <Button 
                          variant="outline"
                          onClick={() => {
                            // Save for later when online
                            alert(t.savedMessage);
                          }}
                          disabled={!doctor.available && isOnline}
                        >
                          {!isOnline ? t.contactLater : t.busy}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <Card className="text-center py-8">
            <CardContent>
              <p className="text-gray-600">
                {filter === 'available' 
                  ? t.noDoctorsAvailable
                  : t.noDoctorsFound}
              </p>
              <Button 
                variant="outline" 
                onClick={() => setFilter('all')}
                className="mt-2"
              >
                {t.showAllDoctors}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}