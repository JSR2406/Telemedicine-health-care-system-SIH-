import React, { useState, useCallback } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ArrowLeft, MapPin, Phone, Search, ShoppingCart, Clock, CheckCircle, XCircle } from 'lucide-react';
import type { Pharmacy, Prescription } from '../App';

interface PharmacyScreenProps {
  prescriptions: Prescription[];
  onBack: () => void;
  isOnline: boolean;
  userLanguage?: 'punjabi' | 'hindi' | 'english';
}

export function PharmacyScreen({ prescriptions, onBack, isOnline, userLanguage = 'punjabi' }: PharmacyScreenProps) {
  // Language text helper
  const getText = useCallback((punjabi: string, hindi: string, english: string) => {
    switch (userLanguage) {
      case 'punjabi': return punjabi;
      case 'hindi': return hindi;
      case 'english': return english;
      default: return english;
    }
  }, [userLanguage]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [selectedPharmacy, setSelectedPharmacy] = useState<Pharmacy | null>(null);

  // Mock pharmacy data
  const pharmacies: Pharmacy[] = [
    {
      id: '1',
      name: 'ਜੀਵਨ ਮੈਡੀਕਲ ਸਟੋਰ',
      address: 'ਮੁੱਖ ਬਾਜ਼ਾਰ, ਅੰਮ੍ਰਿਤਸਰ',
      distance: 0.8,
      phone: '+91 98765 43210',
      medicines: [
        { name: 'ਪੈਰਾਸੀਟਾਮੋਲ 500mg', available: true, price: 15 },
        { name: 'ਸੈਟਰੀਜ਼ਿਨ 10mg', available: true, price: 25 },
        { name: 'ਆਮੋਕਸੀਸਿਲਿਨ 250mg', available: false, price: 0 }
      ]
    },
    {
      id: '2',
      name: 'ਸ਼ਰਮਾ ਫਾਰਮੇਸੀ',
      address: 'ਅੰਮ੍ਰਿਤਸਰ ਰੋਡ, ਜਲੰਧਰ',
      distance: 1.2,
      phone: '+91 98765 43211',
      medicines: [
        { name: 'ਪੈਰਾਸੀਟਾਮੋਲ 500mg', available: true, price: 12 },
        { name: 'ਸੈਟਰੀਜ਼ਿਨ 10mg', available: true, price: 28 },
        { name: 'ਆਮੋਕਸੀਸਿਲਿਨ 250mg', available: true, price: 45 }
      ]
    },
    {
      id: '3',
      name: 'ਪੰਜਾਬ ਮੈਡੀਕਲ ਸਰਵਿਸ',
      address: 'ਸਿਵਲ ਲਾਈਨਜ਼, ਲੁਧਿਆਣਾ',
      distance: 2.1,
      phone: '+91 98765 43212',
      medicines: [
        { name: 'ਪੈਰਾਸੀਟਾਮੋਲ 500mg', available: true, price: 18 },
        { name: 'ਸੈਟਰੀਜ਼ਿਨ 10mg', available: false, price: 0 },
        { name: 'ਆਮੋਕਸੀਸਿਲਿਨ 250mg', available: true, price: 42 }
      ]
    }
  ];

  const filteredPharmacies = pharmacies.filter(pharmacy =>
    pharmacy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pharmacy.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const checkMedicineAvailability = (pharmacy: Pharmacy, medicines: string[]) => {
    const available = medicines.filter(med => 
      pharmacy.medicines.some(pMed => 
        pMed.name.includes(med.split(' ')[0]) && pMed.available
      )
    ).length;
    return { available, total: medicines.length };
  };

  const getTotalPrice = (pharmacy: Pharmacy, medicines: string[]) => {
    return medicines.reduce((total, med) => {
      const foundMed = pharmacy.medicines.find(pMed => 
        pMed.name.includes(med.split(' ')[0]) && pMed.available
      );
      return total + (foundMed?.price || 0);
    }, 0);
  };

  const handleOrderMedicines = (pharmacy: Pharmacy) => {
    if (!selectedPrescription) return;
    
    alert(`ਆਰਡਰ ਕੀਤਾ ਗਿਆ: ${pharmacy.name}\nਕੁੱਲ ਲਾਗਤ: ₹${getTotalPrice(pharmacy, selectedPrescription.medicines.map(m => m.name))}\n\nਤੁਹਾਨੂੰ SMS ਰਾਹੀਂ ਕਨਫਰਮੇਸ਼ਨ ਮਿਲੇਗੀ।`);
  };

  return (
    <div className="min-h-screen p-4 pt-16 medical-bg">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl">
              🏪 {getText('ਨਜ਼ਦੀਕੀ ਫਾਰਮੇਸੀ', 'नजदीकी फार्मेसी', 'Nearby Pharmacies')}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {getText(
                'ਦਵਾਈਆਂ ਦੀ ਉਪਲਬਧਤਾ ਅਤੇ ਕੀਮਤ ਦੇਖੋ',
                'दवाइयों की उपलब्धता और कीमत देखें',
                'Check medicine availability and prices'
              )}
            </p>
          </div>
        </div>

        {/* Prescription Selection */}
        {prescriptions.length > 0 && (
          <Card className="medical-card mb-6">
            <CardHeader>
              <CardTitle>ਨੁਸਖਾ ਚੁਣੋ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {prescriptions.slice(0, 3).map((prescription) => (
                  <div 
                    key={prescription.id} 
                    className={`p-3 border rounded-lg cursor-pointer transition-all ${
                      selectedPrescription?.id === prescription.id 
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedPrescription(prescription)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium">{prescription.doctorName}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{prescription.date}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {prescription.medicines.slice(0, 3).map((med, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {med.name.split(' ')[0]}
                            </Badge>
                          ))}
                          {prescription.medicines.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{prescription.medicines.length - 3} ਹੋਰ
                            </Badge>
                          )}
                        </div>
                      </div>
                      {selectedPrescription?.id === prescription.id && (
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search */}
        <Card className="medical-card mb-6">
          <CardContent className="pt-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="ਫਾਰਮੇਸੀ ਦਾ ਨਾਮ ਜਾਂ ਪਤਾ ਖੋਜੋ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Pharmacy List */}
        <div className="space-y-4">
          {filteredPharmacies.map((pharmacy) => {
            const availability = selectedPrescription 
              ? checkMedicineAvailability(pharmacy, selectedPrescription.medicines.map(m => m.name))
              : { available: 0, total: 0 };
            const totalPrice = selectedPrescription 
              ? getTotalPrice(pharmacy, selectedPrescription.medicines.map(m => m.name))
              : 0;

            return (
              <Card key={pharmacy.id} className="medical-card hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{pharmacy.name}</h3>
                      <div className="flex items-center gap-2 mt-1 text-gray-600 dark:text-gray-300">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{pharmacy.address}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm">
                        <span>📍 {pharmacy.distance} ਕਿਮੀ</span>
                        <span>📞 {pharmacy.phone}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                        ਖੁੱਲਾ
                      </Badge>
                    </div>
                  </div>

                  {selectedPrescription && (
                    <div className="border-t pt-4">
                      <h4 className="font-medium mb-3">ਦਵਾਈਆਂ ਦੀ ਉਪਲਬਧਤਾ:</h4>
                      <div className="space-y-2 mb-4">
                        {selectedPrescription.medicines.map((med, index) => {
                          const pharmacyMed = pharmacy.medicines.find(pMed => 
                            pMed.name.includes(med.name.split(' ')[0])
                          );
                          
                          return (
                            <div key={index} className="flex justify-between items-center p-2 bg-gray-50 dark:bg-gray-700/50 rounded">
                              <div className="flex items-center gap-2">
                                {pharmacyMed?.available ? (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                ) : (
                                  <XCircle className="w-4 h-4 text-red-600" />
                                )}
                                <span className="text-sm">{med.name}</span>
                              </div>
                              <div className="text-right">
                                {pharmacyMed?.available ? (
                                  <span className="text-sm font-medium">₹{pharmacyMed.price}</span>
                                ) : (
                                  <span className="text-sm text-red-600">ਉਪਲਬਧ ਨਹੀਂ</span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <p className="text-sm">
                            <span className="font-medium">{availability.available}/{availability.total}</span> ਦਵਾਈਆਂ ਉਪਲਬਧ
                          </p>
                          {totalPrice > 0 && (
                            <p className="text-lg font-bold text-green-600">
                              ਕੁੱਲ: ₹{totalPrice}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => window.open(`tel:${pharmacy.phone}`)}
                            className="gap-1"
                          >
                            <Phone className="w-3 h-3" />
                            ਕਾਲ
                          </Button>
                          {availability.available > 0 && (
                            <Button 
                              size="sm"
                              onClick={() => handleOrderMedicines(pharmacy)}
                              className="gap-1"
                              disabled={!isOnline}
                            >
                              <ShoppingCart className="w-3 h-3" />
                              ਆਰਡਰ ਕਰੋ
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {!selectedPrescription && (
                    <div className="border-t pt-4">
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                        ਉਪਲਬਧ ਦਵਾਈਆਂ (ਨਮੂਨਾ):
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {pharmacy.medicines.slice(0, 6).map((med, index) => (
                          <div key={index} className="text-xs p-2 bg-gray-50 dark:bg-gray-700/50 rounded">
                            <div className="flex items-center gap-1">
                              {med.available ? (
                                <CheckCircle className="w-3 h-3 text-green-600" />
                              ) : (
                                <XCircle className="w-3 h-3 text-red-600" />
                              )}
                              <span>{med.name}</span>
                            </div>
                            {med.available && (
                              <span className="font-medium">₹{med.price}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* SMS Notification Info */}
        <Card className="medical-card mt-6 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700">
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <div>
                <h4 className="font-medium">📱 SMS ਅਪਡੇਟ</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  ਆਰਡਰ ਕਨਫਰਮੇਸ਼ਨ ਅਤੇ ਤਿਆਰ ਹੋਣ ਦੀ ਜਾਣਕਾਰੀ SMS ਰਾਹੀਂ ਮਿਲੇਗੀ
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {!isOnline && (
          <Card className="medical-card mt-6 bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-700">
            <CardContent className="pt-4">
              <p className="text-amber-800 dark:text-amber-300 text-sm">
                ⚠️ ਆਫਲਾਈਨ ਮੋਡ - ਆਨਲਾਈਨ ਆਉਣ ਤੇ ਰੀਅਲ ਟਾਈਮ ਕੀਮਤਾਂ ਅਤੇ ਉਪਲਬਧਤਾ ਅਪਡੇਟ ਹੋਵੇਗੀ
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}