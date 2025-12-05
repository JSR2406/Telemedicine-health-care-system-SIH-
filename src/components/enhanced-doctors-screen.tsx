import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft, Star, Clock, MapPin, Languages, Video, Phone, MessageCircle, Search, Filter, Wifi, WifiOff } from 'lucide-react';
import { BackendStatusDot } from './backend-status-indicator';
import { Doctor } from '../App';

// Safe hook import with fallback
const useDoctorsSafe = () => {
  try {
    const { useDoctors } = require('../hooks/useBackendIntegration');
    return useDoctors();
  } catch (error) {
    console.warn('Backend doctors integration not available:', error);
    return {
      doctors: [],
      isLoading: false,
      error: null,
      searchDoctors: async () => [],
      getDoctorAvailability: async () => ({
        available: true,
        next_slot: new Date().toISOString(),
        consultation_types: ['video', 'audio', 'text']
      })
    };
  }
};

interface EnhancedDoctorsScreenProps {
  symptoms: string;
  onDoctorSelect: (doctor: Doctor) => void;
  onBack: () => void;
  isOnline: boolean;
  userLanguage?: 'punjabi' | 'hindi' | 'english';
}

export function EnhancedDoctorsScreen({ 
  symptoms, 
  onDoctorSelect, 
  onBack, 
  isOnline, 
  userLanguage = 'punjabi' 
}: EnhancedDoctorsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('');
  const [languageFilter, setLanguageFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  
  const { doctors, isLoading, error, searchDoctors } = useDoctorsSafe();

  const getText = (punjabi: string, hindi: string, english: string) => {
    switch (userLanguage) {
      case 'punjabi': return punjabi;
      case 'hindi': return hindi;
      case 'english': return english;
    }
  };

  // Search doctors on component mount and when filters change
  useEffect(() => {
    const filters = {
      specialization: specialtyFilter || undefined,
      language: languageFilter || undefined,
      serves_rural_areas: true,
      accepts_ayushman: true,
    };
    
    searchDoctors(filters, userLanguage);
  }, [specialtyFilter, languageFilter, userLanguage, searchDoctors]);

  const filteredDoctors = doctors.filter(doctor => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return doctor.name.toLowerCase().includes(query) ||
             doctor.specialty.toLowerCase().includes(query);
    }
    return true;
  });

  const specialties = [
    { value: 'general', label: getText('ਆਮ ਡਾਕਟਰ', 'सामान्य चिकित्सक', 'General Medicine') },
    { value: 'pediatrics', label: getText('ਬੱਚਿਆਂ ਦੇ ਡਾਕਟਰ', 'बाल चिकित्सक', 'Pediatrics') },
    { value: 'gynecology', label: getText('ਔਰਤਾਂ ਦੇ ਡਾਕਟਰ', 'स्त्री रोग विशेषज्ञ', 'Gynecology') },
    { value: 'cardiology', label: getText('ਦਿਲ ਦੇ ਡਾਕਟਰ', 'हृदय रोग विशेषज्ञ', 'Cardiology') },
    { value: 'dermatology', label: getText('ਚਮੜੀ ਦੇ ਡਾਕਟਰ', 'त्वचा विशेषज्ञ', 'Dermatology') },
  ];

  const languages = [
    { value: 'punjabi', label: 'ਪੰਜਾਬੀ' },
    { value: 'hindi', label: 'हिंदी' },
    { value: 'english', label: 'English' },
  ];

  const handleDoctorSelect = async (doctor: Doctor) => {
    // In a real implementation, check availability first
    try {
      // const availability = await getDoctorAvailability(doctor.id, userLanguage);
      // if (availability.available) {
        onDoctorSelect(doctor);
      // } else {
      //   // Show availability dialog or redirect to scheduling
      // }
    } catch (error) {
      console.error('Failed to check doctor availability:', error);
      // Fallback to direct selection
      onDoctorSelect(doctor);
    }
  };

  if (error && doctors.length === 0) {
    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-red-600">
              {getText('ਗਲਤੀ', 'त्रुटि', 'Error')}
            </CardTitle>
            <CardDescription>
              {getText(
                'ਡਾਕਟਰ ਨਹੀਂ ਮਿਲੇ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
                'डॉक्टर नहीं मिले। कृपया पुनः प्रयास करें।',
                'Could not find doctors. Please try again.'
              )}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={onBack} className="w-full">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {getText('ਵਾਪਸ ਜਾਓ', 'वापस जाएं', 'Go Back')}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          {getText('ਵਾਪਸ', 'वापस', 'Back')}
        </Button>
        <div className="flex items-center gap-2">
          <BackendStatusDot />
          {!isOnline && <WifiOff className="h-4 w-4 text-red-500" />}
        </div>
      </div>

      {/* Title and Symptoms */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold">
          {getText('ਡਾਕਟਰ ਚੁਣੋ', 'डॉक्टर चुनें', 'Choose Doctor')}
        </h1>
        {symptoms && (
          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>{getText('ਤਕਲੀਫ਼:', 'लक्षण:', 'Symptoms:')} </strong>
              {symptoms}
            </p>
          </div>
        )}
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder={getText('ਡਾਕਟਰ ਦਾ ਨਾਮ ਜਾਂ ਵਿਸ਼ੇਸ਼ਤਾ', 'डॉक्टर का नाम या विशेषता', 'Doctor name or specialty')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2"
          >
            <Filter className="h-4 w-4" />
            {getText('ਫਿਲਟਰ', 'फिल्टर', 'Filter')}
          </Button>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="space-y-2">
              <label className="text-sm font-medium">
                {getText('ਵਿਸ਼ੇਸ਼ਤਾ', 'विशेषता', 'Specialty')}
              </label>
              <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                <SelectTrigger>
                  <SelectValue placeholder={getText('ਸਾਰੇ', 'सभी', 'All')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">
                    {getText('ਸਾਰੇ', 'सभी', 'All')}
                  </SelectItem>
                  {specialties.map(specialty => (
                    <SelectItem key={specialty.value} value={specialty.value}>
                      {specialty.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">
                {getText('ਭਾਸ਼ਾ', 'भाषा', 'Language')}
              </label>
              <Select value={languageFilter} onValueChange={setLanguageFilter}>
                <SelectTrigger>
                  <SelectValue placeholder={getText('ਸਾਰੀਆਂ', 'सभी', 'All')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">
                    {getText('ਸਾਰੀਆਂ', 'सभी', 'All')}
                  </SelectItem>
                  {languages.map(language => (
                    <SelectItem key={language.value} value={language.value}>
                      {language.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center p-8">
          <div className="text-center space-y-2">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-sm text-gray-600">
              {getText('ਡਾਕਟਰ ਲੱਭ ਰਹੇ ਹਾਂ...', 'डॉक्टर खोज रहे हैं...', 'Finding doctors...')}
            </p>
          </div>
        </div>
      )}

      {/* Results Count */}
      {!isLoading && filteredDoctors.length > 0 && (
        <div className="text-center text-sm text-gray-600">
          {getText(
            `${filteredDoctors.length} ਡਾਕਟਰ ਮਿਲੇ`,
            `${filteredDoctors.length} डॉक्टर मिले`,
            `${filteredDoctors.length} doctors found`
          )}
        </div>
      )}

      {/* Doctors List */}
      <div className="grid gap-4">
        {filteredDoctors.map((doctor) => (
          <Card key={doctor.id} className="doctor-card hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-blue-100">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = `https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=64&h=64&fit=crop&crop=face`;
                    }}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{doctor.name}</h3>
                      <p className="text-gray-600 dark:text-gray-300">{doctor.specialty}</p>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      {doctor.available ? (
                        <Badge variant="default" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                          {getText('ਉਪਲਬਧ', 'उपलब्ध', 'Available')}
                        </Badge>
                      ) : (
                        <Badge variant="secondary">
                          <Clock className="w-3 h-3 mr-1" />
                          {getText('ਵਿਅਸਤ', 'व्यस्त', 'Busy')}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{doctor.rating}</span>
                      <span>•</span>
                      <span>{doctor.experience}</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <Languages className="h-4 w-4" />
                      <span>{doctor.languages.join(', ')}</span>
                    </div>

                    {!isOnline && (
                      <div className="flex items-center gap-2 text-sm text-orange-600">
                        <WifiOff className="h-4 w-4" />
                        {getText('ਆਫਲਾਈਨ ਮੋਡ', 'ऑफ़लाइन मोड', 'Offline Mode')}
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    {doctor.available ? (
                      <>
                        <Button 
                          onClick={() => handleDoctorSelect(doctor)}
                          className="flex-1 h-12"
                        >
                          <Video className="mr-2 h-4 w-4" />
                          {getText('ਵੀਡੀਓ ਕਾਲ', 'वीडियो कॉल', 'Video Call')}
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          onClick={() => handleDoctorSelect(doctor)}
                          className="flex-1 h-12"
                        >
                          <Phone className="mr-2 h-4 w-4" />
                          {getText('ਆਡੀਓ', 'ऑडियो', 'Audio')}
                        </Button>
                      </>
                    ) : (
                      <Button 
                        variant="outline" 
                        onClick={() => handleDoctorSelect(doctor)}
                        className="w-full h-12"
                      >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        {getText('ਸੰਦੇਸ਼ ਭੇਜੋ', 'संदेश भेजें', 'Send Message')}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {!isLoading && filteredDoctors.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium mb-2">
            {getText('ਕੋਈ ਡਾਕਟਰ ਨਹੀਂ ਮਿਲਿਆ', 'कोई डॉक्टर नहीं मिला', 'No doctors found')}
          </h3>
          <p className="text-gray-500 mb-4">
            {getText(
              'ਆਪਣੇ ਫਿਲਟਰ ਬਦਲ ਕੇ ਦੇਖੋ',
              'अपने फिल्टर बदलकर देखें',
              'Try adjusting your filters'
            )}
          </p>
          <Button 
            variant="outline" 
            onClick={() => {
              setSearchQuery('');
              setSpecialtyFilter('');
              setLanguageFilter('');
            }}
          >
            {getText('ਸਾਰੇ ਫਿਲਟਰ ਹਟਾਓ', 'सभी फिल्टर हटाएं', 'Clear all filters')}
          </Button>
        </div>
      )}

      {/* Quick Connect Option */}
      {!isLoading && filteredDoctors.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4">
          <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-blue-900 dark:text-blue-100">
                    {getText('ਜਲਦੀ ਚਾਹੀਦਾ?', 'जल्दी चाहिए?', 'Need urgent help?')}
                  </p>
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    {getText('ਤੁਰੰਤ ਉਪਲਬਧ ਡਾਕਟਰ ਨਾਲ ਜੁੜੋ', 'तुरंत उपलब्ध डॉक्टर से जुड़ें', 'Connect with available doctor instantly')}
                  </p>
                </div>
                <Button 
                  className="bg-blue-600 hover:bg-blue-700"
                  onClick={() => {
                    const availableDoctor = filteredDoctors.find(d => d.available);
                    if (availableDoctor) {
                      handleDoctorSelect(availableDoctor);
                    }
                  }}
                >
                  {getText('ਜੁੜੋ', 'जुड़ें', 'Connect')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}