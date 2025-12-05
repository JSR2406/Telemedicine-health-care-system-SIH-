import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, FileText, Stethoscope, TestTube, Syringe, Calendar, Download } from 'lucide-react';
import type { MedicalRecord, Prescription } from '../App';

interface MedicalHistoryScreenProps {
  records: MedicalRecord[];
  prescriptions: Prescription[];
  onBack: () => void;
  isOnline: boolean;
}

export function MedicalHistoryScreen({ records, prescriptions, onBack, isOnline }: MedicalHistoryScreenProps) {
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);

  // Mock medical records data
  const mockRecords: MedicalRecord[] = records.length > 0 ? records : [
    {
      id: '1',
      date: '2024-12-15',
      type: 'consultation',
      doctorName: 'Dr. Rajvir Singh',
      diagnosis: 'ਵਾਇਰਲ ਫੀਵਰ (Viral Fever)',
      notes: 'ਮਰੀਜ਼ ਨੂੰ 3 ਦਿਨ ਤੋਂ ਬੁਖਾਰ ਅਤੇ ਸਿਰ ਦਰਦ। ਆਰਾਮ ਅਤੇ ਦਵਾਈ ਦੀ ਸਲਾਹ ਦਿੱਤੀ।'
    },
    {
      id: '2',
      date: '2024-12-10',
      type: 'test',
      doctorName: 'Dr. Preet Kaur',
      notes: 'ਖੂਨ ਦੀ ਜਾਂਚ - ਸਾਰੇ ਮਾਪਦੰਡ ਸਧਾਰਣ। ਹੀਮੋਗਲੋਬਿਨ 12.5 g/dL'
    },
    {
      id: '3',
      date: '2024-12-01',
      type: 'vaccination',
      doctorName: 'CHW Harpreet Singh',
      notes: 'ਫਲੂ ਵੈਕਸੀਨ ਦਿੱਤੀ ਗਈ। ਅਗਲੀ ਡੋਜ਼ 6 ਮਹੀਨੇ ਬਾਅਦ।'
    }
  ];

  const getRecordIcon = (type: string) => {
    switch (type) {
      case 'consultation': return <Stethoscope className="w-4 h-4" />;
      case 'test': return <TestTube className="w-4 h-4" />;
      case 'vaccination': return <Syringe className="w-4 h-4" />;
      case 'prescription': return <FileText className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getRecordTypeText = (type: string) => {
    switch (type) {
      case 'consultation': return 'ਸਲਾਹ';
      case 'test': return 'ਜਾਂਚ';
      case 'vaccination': return 'ਟੀਕਾ';
      case 'prescription': return 'ਨੁਸਖਾ';
      default: return 'ਰਿਕਾਰਡ';
    }
  };

  const getRecordColor = (type: string) => {
    switch (type) {
      case 'consultation': return 'bg-blue-100 text-blue-600';
      case 'test': return 'bg-green-100 text-green-600';
      case 'vaccination': return 'bg-purple-100 text-purple-600';
      case 'prescription': return 'bg-orange-100 text-orange-600';
      default: return 'bg-gray-100 text-gray-600';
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
            <h1 className="text-xl">ਮੈਡੀਕਲ ਇਤਿਹਾਸ (Medical History)</h1>
            <p className="text-gray-600 text-sm">
              ਤੁਹਾਡੇ ਸਾਰੇ ਸਿਹਤ ਰਿਕਾਰਡ
            </p>
          </div>
        </div>

        {/* Offline Notice */}
        {!isOnline && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-800 text-sm">
              ਆਫਲਾਈਨ ਮੋਡ - ਸਥਾਨਕ ਰੂਪ ਵਿੱਚ ਸੇਵ ਕੀਤੇ ਰਿਕਾਰਡ ਦਿਖਾਏ ਜਾ ਰਹੇ ਹਨ
            </p>
          </div>
        )}

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">ਸਾਰੇ</TabsTrigger>
            <TabsTrigger value="consultation">ਸਲਾਹ</TabsTrigger>
            <TabsTrigger value="test">ਜਾਂਚ</TabsTrigger>
            <TabsTrigger value="vaccination">ਟੀਕੇ</TabsTrigger>
            <TabsTrigger value="prescription">ਨੁਸਖੇ</TabsTrigger>
          </TabsList>

          {/* All Records */}
          <TabsContent value="all" className="mt-6">
            <div className="space-y-4">
              {mockRecords.map((record) => (
                <Card key={record.id} className="hover:shadow-lg transition-shadow cursor-pointer"
                      onClick={() => setSelectedRecord(record)}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-3 flex-1">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getRecordColor(record.type)}`}>
                          {getRecordIcon(record.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold">{record.doctorName}</h3>
                            <Badge variant="outline" className="text-xs">
                              {getRecordTypeText(record.type)}
                            </Badge>
                          </div>
                          {record.diagnosis && (
                            <p className="text-gray-700 mb-1">{record.diagnosis}</p>
                          )}
                          <p className="text-sm text-gray-600 line-clamp-2">{record.notes}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                          <Calendar className="w-4 h-4" />
                          <span>{record.date}</span>
                        </div>
                        <Button variant="outline" size="sm" className="gap-1">
                          <Download className="w-3 h-3" />
                          ਡਾਊਨਲੋਡ
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Consultations */}
          <TabsContent value="consultation" className="mt-6">
            <div className="space-y-4">
              {mockRecords.filter(r => r.type === 'consultation').map((record) => (
                <Card key={record.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Stethoscope className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{record.doctorName}</h3>
                        <p className="text-sm text-gray-600">{record.date}</p>
                      </div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">ਤਸ਼ਖੀਸ:</h4>
                      <p className="text-gray-700 mb-3">{record.diagnosis}</p>
                      <h4 className="font-semibold mb-2">ਵੇਰਵਾ:</h4>
                      <p className="text-gray-700">{record.notes}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Tests */}
          <TabsContent value="test" className="mt-6">
            <div className="space-y-4">
              {mockRecords.filter(r => r.type === 'test').map((record) => (
                <Card key={record.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <TestTube className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{record.doctorName}</h3>
                        <p className="text-sm text-gray-600">{record.date}</p>
                      </div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">ਜਾਂਚ ਨਤੀਜੇ:</h4>
                      <p className="text-gray-700">{record.notes}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Vaccinations */}
          <TabsContent value="vaccination" className="mt-6">
            <div className="space-y-4">
              {mockRecords.filter(r => r.type === 'vaccination').map((record) => (
                <Card key={record.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Syringe className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{record.doctorName}</h3>
                        <p className="text-sm text-gray-600">{record.date}</p>
                      </div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">ਟੀਕਾ ਵੇਰਵਾ:</h4>
                      <p className="text-gray-700">{record.notes}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Prescriptions */}
          <TabsContent value="prescription" className="mt-6">
            <div className="space-y-4">
              {prescriptions.map((prescription) => (
                <Card key={prescription.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{prescription.doctorName}</h3>
                        <p className="text-sm text-gray-600">{prescription.date}</p>
                      </div>
                    </div>
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2">ਤਸ਼ਖੀਸ:</h4>
                      <p className="text-gray-700 mb-3">{prescription.diagnosis}</p>
                      <h4 className="font-semibold mb-2">ਦਵਾਈਆਂ:</h4>
                      <div className="space-y-2">
                        {prescription.medicines.map((medicine, index) => (
                          <div key={index} className="text-sm">
                            <span className="font-medium">{medicine.name}</span> - {medicine.dosage}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Health Summary */}
        <Card className="mt-8 bg-gradient-to-r from-blue-50 to-green-50 border-none">
          <CardHeader>
            <CardTitle>ਸਿਹਤ ਸਾਰਾਂਸ਼ (Health Summary)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{mockRecords.filter(r => r.type === 'consultation').length}</div>
                <div className="text-sm text-gray-600">ਸਲਾਹਾਂ</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{mockRecords.filter(r => r.type === 'test').length}</div>
                <div className="text-sm text-gray-600">ਜਾਂਚਾਂ</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{mockRecords.filter(r => r.type === 'vaccination').length}</div>
                <div className="text-sm text-gray-600">ਟੀਕੇ</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{prescriptions.length}</div>
                <div className="text-sm text-gray-600">ਨੁਸਖੇ</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}