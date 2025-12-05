import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { ArrowLeft, Camera, Upload, AlertTriangle, Stethoscope, Eye, Thermometer, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface VeterinaryDiagnosisScreenProps {
  userLanguage: 'punjabi' | 'hindi' | 'english';
  onBack: () => void;
  isOnline: boolean;
}

interface AnimalCondition {
  condition: string;
  confidence: number;
  description: string;
  urgency: 'low' | 'medium' | 'high';
  recommendations: string[];
}

interface DiagnosisResult {
  animalType: string;
  conditions: AnimalCondition[];
  generalAdvice: string[];
}

export function VeterinaryDiagnosisScreen({ userLanguage, onBack, isOnline }: VeterinaryDiagnosisScreenProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null);
  const [animalType, setAnimalType] = useState<string>('');

  const translations = {
    punjabi: {
      title: 'ਪਸ਼ੂ ਸਿਹਤ ਜਾਂਚ',
      subtitle: 'AI ਦੁਆਰਾ ਪਸ਼ੂਆਂ ਦੀ ਸਿਹਤ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ',
      uploadImage: 'ਤਸਵੀਰ ਅਪਲੋਡ ਕਰੋ',
      takePhoto: 'ਫੋਟੋ ਖਿੱਚੋ',
      animalType: 'ਪਸ਼ੂ ਦੀ ਕਿਸਮ',
      selectAnimal: 'ਪਸ਼ੂ ਚੁਣੋ',
      cow: 'ਗਾਂ',
      buffalo: 'ਭੈਂਸ',
      goat: 'ਬੱਕਰੀ',
      sheep: 'ਭੇਡ',
      chicken: 'ਮੁਰਗੀ',
      dog: 'ਕੁੱਤਾ',
      cat: 'ਬਿੱਲੀ',
      analyze: 'ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ',
      analyzing: 'ਵਿਸ਼ਲੇਸ਼ਣ ਹੋ ਰਿਹਾ ਹੈ...',
      results: 'ਨਤੀਜੇ',
      confidence: 'ਯਕੀਨ',
      urgency: 'ਤਾਤਕਾਲਿਕਤਾ',
      low: 'ਘੱਟ',
      medium: 'ਦਰਮਿਆਨੀ',
      high: 'ਜ਼ਿਆਦਾ',
      recommendations: 'ਸਿਫਾਰਸ਼ਾਂ',
      disclaimer: 'ਚੇਤਾਵਨੀ: ਇਹ ਸਿਰਫ ਸ਼ੁਰੂਆਤੀ ਸੁਝਾਅ ਹੈ। ਕੁਆਲੀਫਾਈਡ ਪਸ਼ੂ ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਜ਼ਰੂਰੀ ਹੈ।',
      findVet: 'ਪਸ਼ੂ ਡਾਕਟਰ ਲੱਭੋ',
      newAnalysis: 'ਨਵਾਂ ਵਿਸ਼ਲੇਸ਼ਣ'
    },
    hindi: {
      title: 'पशु स्वास्थ्य जांच',
      subtitle: 'AI द्वारा पशुओं के स्वास्थ्य का विश्लेषण',
      uploadImage: 'तस्वीर अपलोड करें',
      takePhoto: 'फोटो लें',
      animalType: 'पशु का प्रकार',
      selectAnimal: 'पशु चुनें',
      cow: 'गाय',
      buffalo: 'भैंस',
      goat: 'बकरी',
      sheep: 'भेड़',
      chicken: 'मुर्गी',
      dog: 'कुत्ता',
      cat: 'बिल्ली',
      analyze: 'विश्लेषण करें',
      analyzing: 'विश्लेषण हो रहा है...',
      results: 'परिणाम',
      confidence: 'विश्वास',
      urgency: 'तात्कालिकता',
      low: 'कम',
      medium: 'मध्यम',
      high: 'अधिक',
      recommendations: 'सुझाव',
      disclaimer: 'चेतावनी: यह केवल प्रारंभिक सुझाव है। योग्य पशु चिकित्सक से सलाह आवश्यक है।',
      findVet: 'पशु चिकित्सक खोजें',
      newAnalysis: 'नया विश्लेषण'
    },
    english: {
      title: 'Animal Health Check',
      subtitle: 'AI-powered analysis of animal health conditions',
      uploadImage: 'Upload Image',
      takePhoto: 'Take Photo',
      animalType: 'Animal Type',
      selectAnimal: 'Select Animal',
      cow: 'Cow',
      buffalo: 'Buffalo',
      goat: 'Goat',
      sheep: 'Sheep',
      chicken: 'Chicken',
      dog: 'Dog',
      cat: 'Cat',
      analyze: 'Analyze',
      analyzing: 'Analyzing...',
      results: 'Results',
      confidence: 'Confidence',
      urgency: 'Urgency',
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      recommendations: 'Recommendations',
      disclaimer: 'Disclaimer: This is only a preliminary suggestion. Consultation with a qualified veterinarian is essential.',
      findVet: 'Find Veterinarian',
      newAnalysis: 'New Analysis'
    }
  };

  const t = translations[userLanguage];

  const animalTypes = [
    { value: 'cow', label: t.cow, icon: '🐄' },
    { value: 'buffalo', label: t.buffalo, icon: '🐃' },
    { value: 'goat', label: t.goat, icon: '🐐' },
    { value: 'sheep', label: t.sheep, icon: '🐑' },
    { value: 'chicken', label: t.chicken, icon: '🐔' },
    { value: 'dog', label: t.dog, icon: '🐕' },
    { value: 'cat', label: t.cat, icon: '🐱' }
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const mockAnalyzeImage = async () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock diagnosis results based on animal type
    const mockResults: { [key: string]: DiagnosisResult } = {
      cow: {
        animalType: 'Cow',
        conditions: [
          {
            condition: 'Possible Skin Dermatitis',
            confidence: 78,
            description: 'Inflammatory skin condition common in cattle',
            urgency: 'medium',
            recommendations: [
              'Keep the affected area clean and dry',
              'Apply antiseptic cream if available',
              'Monitor for spread or worsening'
            ]
          },
          {
            condition: 'Minor Wound/Scratch',
            confidence: 65,
            description: 'Surface-level injury, likely from fencing or thorns',
            urgency: 'low',
            recommendations: [
              'Clean with clean water',
              'Apply wound spray if available',
              'Check for infection signs daily'
            ]
          }
        ],
        generalAdvice: [
          'Ensure clean drinking water',
          'Check for fever or loss of appetite',
          'Isolate if condition spreads'
        ]
      },
      goat: {
        animalType: 'Goat',
        conditions: [
          {
            condition: 'Possible Parasite Infection',
            confidence: 82,
            description: 'Signs consistent with external parasite infestation',
            urgency: 'high',
            recommendations: [
              'Use antiparasitic treatment',
              'Improve hygiene conditions',
              'Separate from healthy animals'
            ]
          }
        ],
        generalAdvice: [
          'Regular deworming schedule',
          'Maintain clean shelter',
          'Monitor other animals for symptoms'
        ]
      }
    };

    const result = mockResults[animalType] || mockResults['cow'];
    setDiagnosisResult(result);
    setIsAnalyzing(false);
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onBack}
            className="mr-4"
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div>
            <h1 className="text-2xl mb-1">{t.title}</h1>
            <p className="text-gray-600 dark:text-gray-300">{t.subtitle}</p>
          </div>
        </div>

        {/* Disclaimer */}
        <Alert className="mb-6 border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="text-amber-800 dark:text-amber-300">
            {t.disclaimer}
          </AlertDescription>
        </Alert>

        {!diagnosisResult ? (
          /* Upload and Analysis Interface */
          <div className="space-y-6">
            {/* Animal Type Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="h-5 w-5" />
                  {t.animalType}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {animalTypes.map((animal) => (
                    <Button
                      key={animal.value}
                      variant={animalType === animal.value ? "default" : "outline"}
                      className="h-20 flex-col gap-2"
                      onClick={() => setAnimalType(animal.value)}
                    >
                      <span className="text-2xl">{animal.icon}</span>
                      <span className="text-sm">{animal.label}</span>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Image Upload */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Camera className="h-5 w-5" />
                  {t.uploadImage}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedImage ? (
                  <div className="space-y-4">
                    <div className="relative">
                      <img 
                        src={selectedImage} 
                        alt="Selected animal" 
                        className="w-full max-w-md mx-auto rounded-lg border-2 border-dashed border-gray-300"
                      />
                    </div>
                    <div className="flex gap-3 justify-center">
                      <label className="cursor-pointer">
                        <Button variant="outline" asChild>
                          <span>
                            <Upload className="h-4 w-4 mr-2" />
                            Change Image
                          </span>
                        </Button>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                      <Button 
                        onClick={mockAnalyzeImage}
                        disabled={!animalType || !isOnline || isAnalyzing}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {isAnalyzing ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            {t.analyzing}
                          </>
                        ) : (
                          <>
                            <Eye className="h-4 w-4 mr-2" />
                            {t.analyze}
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    <Camera className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      Upload a clear photo of your animal
                    </p>
                    <label className="cursor-pointer">
                      <Button asChild>
                        <span>
                          <Upload className="h-4 w-4 mr-2" />
                          {t.uploadImage}
                        </span>
                      </Button>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Results Interface */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl flex items-center gap-2">
                <Stethoscope className="h-5 w-5" />
                {t.results} - {diagnosisResult.animalType}
              </h2>
              <Button onClick={() => {
                setDiagnosisResult(null);
                setSelectedImage(null);
                setAnimalType('');
              }}>
                {t.newAnalysis}
              </Button>
            </div>

            {selectedImage && (
              <div className="flex justify-center mb-6">
                <img 
                  src={selectedImage} 
                  alt="Analyzed animal" 
                  className="w-64 h-64 object-cover rounded-lg border"
                />
              </div>
            )}

            {/* Diagnosis Results */}
            <div className="grid gap-4">
              {diagnosisResult.conditions.map((condition, index) => (
                <Card key={index} className="border-l-4 border-l-blue-500">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{condition.condition}</CardTitle>
                      <div className="flex gap-2">
                        <Badge variant="secondary">
                          {t.confidence}: {condition.confidence}%
                        </Badge>
                        <Badge className={getUrgencyColor(condition.urgency)}>
                          {condition.urgency === 'high' ? t.high : 
                           condition.urgency === 'medium' ? t.medium : t.low}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {condition.description}
                    </p>
                    <div>
                      <h4 className="font-medium mb-2">{t.recommendations}:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 dark:text-gray-300">
                        {condition.recommendations.map((rec, idx) => (
                          <li key={idx}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* General Advice */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  General Care Advice
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                  {diagnosisResult.generalAdvice.map((advice, index) => (
                    <li key={index}>{advice}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3 justify-center">
              <Button variant="outline" className="bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20">
                {t.findVet}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}