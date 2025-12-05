import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, FileText, Download, Calendar, Clock, Pill, AlertCircle } from 'lucide-react';
import type { Prescription } from '../App';

interface PrescriptionsScreenProps {
  prescriptions: Prescription[];
  onBack: () => void;
  isOnline: boolean;
}

export function PrescriptionsScreen({ prescriptions, onBack, isOnline }: PrescriptionsScreenProps) {
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  // Mock prescription data if none exist
  const mockPrescriptions: Prescription[] = prescriptions.length > 0 ? prescriptions : [
    {
      id: '1',
      doctorName: 'Dr. Rajvir Singh',
      date: '2024-12-15',
      diagnosis: 'ਆਮ ਠੰਡ ਅਤੇ ਖੰਘ (Common Cold and Cough)',
      medicines: [
        {
          name: 'ਪੈਰਾਸੀਟਾਮੋਲ (Paracetamol) 500mg',
          dosage: '1 ਗੋਲੀ',
          duration: '5 ਦਿਨ',
          instructions: 'ਦਿਨ ਵਿੱਚ 3 ਵਾਰ ਖਾਣੇ ਤੋਂ ਬਾਅਦ'
        },
        {
          name: 'ਕਫ ਸਿਰਪ (Cough Syrup)',
          dosage: '5ml',
          duration: '7 ਦਿਨ',
          instructions: 'ਦਿਨ ਵਿੱਚ 3 ਵਾਰ'
        }
      ],
      followUp: '1 ਹਫ਼ਤੇ ਬਾਅਦ ਜੇਕਰ ਖੰਘ ਜਾਰੀ ਰਹੇ'
    },
    {
      id: '2',
      doctorName: 'Dr. Preet Kaur',
      date: '2024-12-10',
      diagnosis: 'ਪੇਟ ਦਰਦ ਅਤੇ ਅਪਚ (Stomach Pain and Indigestion)',
      medicines: [
        {
          name: 'ਆਂਤੋਪੋਲ (Antopol)',
          dosage: '1 ਗੋਲੀ',
          duration: '3 ਦਿਨ',
          instructions: 'ਖਾਣੇ ਤੋਂ ਪਹਿਲਾਂ'
        }
      ],
      followUp: 'ਜ਼ਰੂਰਤ ਪੈਣ ਤੇ ਹੀ'
    }
  ];

  const downloadPrescription = (prescription: Prescription) => {
    // Mock download functionality
    alert(`ਨੁਸਖਾ ਡਾਊਨਲੋਡ ਹੋ ਰਿਹਾ ਹੈ: ${prescription.id}`);
  };

  const isRecentPrescription = (date: string) => {
    const prescDate = new Date(date);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - prescDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
  };

  if (selectedPrescription) {
    return (
      <div className="min-h-screen p-4 pt-16">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" size="icon" onClick={() => setSelectedPrescription(null)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl">ਨੁਸਖਾ ਵੇਰਵਾ (Prescription Details)</h1>
          </div>

          <Card>
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{selectedPrescription.doctorName}</CardTitle>
                  <p className="text-gray-600 text-sm">ਮਿਤੀ: {selectedPrescription.date}</p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => downloadPrescription(selectedPrescription)}
                  className="gap-2"
                >
                  <Download className="w-4 h-4" />
                  ਡਾਊਨਲੋਡ
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Diagnosis */}
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  ਤਸ਼ਖੀਸ (Diagnosis)
                </h3>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">
                  {selectedPrescription.diagnosis}
                </p>
              </div>

              {/* Medicines */}
              <div>
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Pill className="w-4 h-4" />
                  ਦਵਾਈਆਂ (Medicines)
                </h3>
                <div className="space-y-3">
                  {selectedPrescription.medicines.map((medicine, index) => (
                    <Card key={index} className="bg-blue-50 border-blue-200">
                      <CardContent className="pt-4">
                        <h4 className="font-medium text-blue-800 mb-2">{medicine.name}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                          <div>
                            <span className="font-medium">ਖੁਰਾਕ:</span> {medicine.dosage}
                          </div>
                          <div>
                            <span className="font-medium">ਮਿਆਦ:</span> {medicine.duration}
                          </div>
                          <div className="md:col-span-1">
                            <span className="font-medium">ਹਦਾਇਤਾਂ:</span> {medicine.instructions}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Follow-up */}
              {selectedPrescription.followUp && (
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    ਅਗਲੀ ਮੁਲਾਕਾਤ (Follow-up)
                  </h3>
                  <p className="text-gray-700 bg-amber-50 p-3 rounded-lg border border-amber-200">
                    {selectedPrescription.followUp}
                  </p>
                </div>
              )}

              {/* Important Notes */}
              <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                <h3 className="font-semibold text-red-800 mb-2">ਮਹੱਤਵਪੂਰਨ ਨੋਟ (Important Notes)</h3>
                <ul className="text-sm text-red-700 space-y-1">
                  <li>• ਦਵਾਈ ਦਾ ਪੂਰਾ ਕੋਰਸ ਲਓ</li>
                  <li>• ਠੀਕ ਸਮੇਂ 'ਤੇ ਦਵਾਈ ਲਓ</li>
                  <li>• ਸਾਈਡ ਇਫੈਕਟ ਮਹਿਸੂਸ ਹੋਣ 'ਤੇ ਡਾਕਟਰ ਨੂੰ ਸੰਪਰਕ ਕਰੋ</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pt-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl">ਮੇਰੇ ਨੁਸਖੇ (My Prescriptions)</h1>
            <p className="text-gray-600 text-sm">
              ਤੁਹਾਡੇ ਸਾਰੇ ਮੈਡੀਕਲ ਰਿਕਾਰਡ
            </p>
          </div>
        </div>

        {/* Offline Notice */}
        {!isOnline && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-800 text-sm">
              ਆਫਲਾਈਨ ਮੋਡ - ਸਥਾਨਕ ਰੂਪ ਵਿੱਚ ਸੇਵ ਕੀਤੇ ਨੁਸਖੇ ਦਿਖਾਏ ਜਾ ਰਹੇ ਹਨ
            </p>
          </div>
        )}

        {/* Prescriptions List */}
        {mockPrescriptions.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-semibold mb-2">ਕੋਈ ਨੁਸਖਾ ਨਹੀਂ ਮਿਲਿਆ</h3>
              <p className="text-gray-600 mb-4">
                ਤੁਹਾਡੇ ਪਾਸ ਅਜੇ ਕੋਈ ਡਿਜਿਟਲ ਨੁਸਖਾ ਨਹੀਂ ਹੈ
              </p>
              <Button onClick={onBack}>
                ਡਾਕਟਰ ਨਾਲ ਸਲਾਹ ਕਰੋ
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {mockPrescriptions.map((prescription) => (
              <Card 
                key={prescription.id} 
                className="cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setSelectedPrescription(prescription)}
              >
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{prescription.doctorName}</h3>
                      <p className="text-gray-600">{prescription.diagnosis}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{prescription.date}</span>
                      </div>
                      {isRecentPrescription(prescription.date) && (
                        <Badge className="bg-green-100 text-green-600">ਨਵਾਂ</Badge>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Pill className="w-4 h-4" />
                        <span>{prescription.medicines.length} ਦਵਾਈਆਂ</span>
                      </div>
                      {prescription.followUp && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>ਫਾਲੋਅਪ ਲੋੜੀਂਦਾ</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          downloadPrescription(prescription);
                        }}
                        className="gap-1"
                      >
                        <Download className="w-3 h-3" />
                        ਡਾਊਨਲੋਡ
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-8 flex gap-4">
          <Button onClick={onBack} className="flex-1">
            ਨਵੀ ਸਲਾਹ ਲਓ
          </Button>
          <Button variant="outline" onClick={() => alert('ਐਮਰਜੈਂਸੀ ਸੰਪਰਕ: 108')}>
            ਐਮਰਜੈਂਸੀ
          </Button>
        </div>
      </div>
    </div>
  );
}