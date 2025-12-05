import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, Users, Calendar, AlertTriangle, TrendingUp, MapPin, Phone, FileText } from 'lucide-react';

interface CHWDashboardProps {
  onBack: () => void;
  isOnline: boolean;
}

interface Patient {
  id: string;
  name: string;
  age: number;
  condition: string;
  lastVisit: string;
  priority: 'high' | 'medium' | 'low';
  phone: string;
  location: string;
}

export function CHWDashboard({ onBack, isOnline }: CHWDashboardProps) {
  const [selectedTab, setSelectedTab] = useState('patients');

  // Mock data for CHW dashboard
  const patients: Patient[] = [
    {
      id: '1',
      name: 'ਗੁਰਪ੍ਰੀਤ ਕੌਰ',
      age: 45,
      condition: 'ਮਧੁਮੇਹ (Diabetes)',
      lastVisit: '2024-12-10',
      priority: 'high',
      phone: '+91 98765 43210',
      location: 'ਪਿੰਡ ਰਾਜਪੁਰਾ'
    },
    {
      id: '2',
      name: 'ਰਾਜਿੰਦਰ ਸਿੰਘ',
      age: 62,
      condition: 'ਉੱਚ ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ',
      lastVisit: '2024-12-12',
      priority: 'medium',
      phone: '+91 98765 43211',
      location: 'ਪਿੰਡ ਰਾਮਪੁਰਾ'
    },
    {
      id: '3',
      name: 'ਸਰਬਜੀਤ ਕੌਰ',
      age: 28,
      condition: 'ਗਰਭਾਵਸਥਾ',
      lastVisit: '2024-12-08',
      priority: 'high',
      phone: '+91 98765 43212',
      location: 'ਪਿੰਡ ਰਾਜਪੁਰਾ'
    }
  ];

  const appointments = [
    {
      id: '1',
      patientName: 'ਬਲਜੀਤ ਸਿੰਘ',
      time: '10:00 AM',
      type: 'ਰੁਟੀਨ ਚੈਕਅਪ',
      location: 'ਪਿੰਡ ਸਿੰਘਪੁਰਾ'
    },
    {
      id: '2',
      patientName: 'ਸੁਖਵੀਰ ਕੌਰ',
      time: '2:00 PM',
      type: 'ਟੀਕਾਕਰਣ',
      location: 'ਪਿੰਡ ਰਾਮਪੁਰਾ'
    }
  ];

  const healthAlerts = [
    {
      id: '1',
      title: 'ਡੇਂਗੂ ਦਾ ਖ਼ਤਰਾ',
      description: 'ਖੇਤਰ ਵਿੱਚ ਡੇਂਗੂ ਦੇ ਕੇਸ ਵਧ ਰਹੇ ਹਨ',
      severity: 'high',
      date: '2024-12-15'
    },
    {
      id: '2',
      title: 'ਟੀਕਾਕਰਣ ਮੁਹਿੰਮ',
      description: 'ਬੱਚਿਆਂ ਦੇ ਲਈ ਪੋਲੀਓ ਟੀਕੇ',
      severity: 'medium',
      date: '2024-12-18'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-600';
      case 'medium': return 'bg-orange-100 text-orange-600';
      case 'low': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return 'ਤੁਰੰਤ';
      case 'medium': return 'ਮੱਧਮ';
      case 'low': return 'ਘੱਟ';
      default: return 'ਸਾਧਾਰਣ';
    }
  };

  return (
    <div className="min-h-screen p-4 pt-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl">CHW ਡੈਸ਼ਬੋਰਡ</h1>
            <p className="text-gray-600 text-sm">
              ਕਮਿਊਨਿਟੀ ਹੈਲਥ ਵਰਕਰ ਪੈਨਲ
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">156</div>
                  <div className="text-sm text-gray-600">ਕੁੱਲ ਮਰੀਜ਼</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">8</div>
                  <div className="text-sm text-gray-600">ਅੱਜ ਮੁਲਾਕਾਤਾਂ</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">3</div>
                  <div className="text-sm text-gray-600">ਜ਼ਰੂਰੀ ਕੇਸ</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">12</div>
                  <div className="text-sm text-gray-600">ਇਸ ਹਫ਼ਤੇ</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="patients">ਮਰੀਜ਼</TabsTrigger>
            <TabsTrigger value="appointments">ਮੁਲਾਕਾਤਾਂ</TabsTrigger>
            <TabsTrigger value="alerts">ਅਲਰਟ</TabsTrigger>
            <TabsTrigger value="reports">ਰਿਪੋਰਟਾਂ</TabsTrigger>
          </TabsList>

          {/* Patients Tab */}
          <TabsContent value="patients" className="mt-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">ਮਰੀਜ਼ਾਂ ਦੀ ਸੂਚੀ</h2>
                <Button size="sm">ਨਵਾਂ ਮਰੀਜ਼ ਜੋੜੋ</Button>
              </div>
              
              {patients.map((patient) => (
                <Card key={patient.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                          <Users className="w-6 h-6 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{patient.name}</h3>
                          <p className="text-sm text-gray-600">ਉਮਰ: {patient.age} ਸਾਲ</p>
                          <p className="text-sm text-gray-700">{patient.condition}</p>
                          <div className="flex items-center gap-4 mt-2 text-sm">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              <span>{patient.location}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Phone className="w-3 h-3" />
                              <span>{patient.phone}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getPriorityColor(patient.priority)}>
                          {getPriorityText(patient.priority)}
                        </Badge>
                        <p className="text-sm text-gray-500 mt-2">
                          ਆਖਰੀ ਮੁਲਾਕਾਤ: {patient.lastVisit}
                        </p>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm">ਸੰਪਰਕ ਕਰੋ</Button>
                          <Button size="sm" variant="outline">ਵੇਰਵਾ</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Appointments Tab */}
          <TabsContent value="appointments" className="mt-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">ਅੱਜ ਦੀਆਂ ਮੁਲਾਕਾਤਾਂ</h2>
                <Button size="sm">ਨਵੀਂ ਮੁਲਾਕਾਤ</Button>
              </div>

              {appointments.map((appointment) => (
                <Card key={appointment.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{appointment.patientName}</h3>
                          <p className="text-sm text-gray-600">{appointment.type}</p>
                          <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                            <span>⏰ {appointment.time}</span>
                            <span>📍 {appointment.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm">ਸ਼ੁਰੂ ਕਰੋ</Button>
                        <Button size="sm" variant="outline">ਮੁਲਤਵੀ</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" className="mt-6">
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">ਸਿਹਤ ਅਲਰਟ</h2>
              
              {healthAlerts.map((alert) => (
                <Card key={alert.id} className={`border-l-4 ${
                  alert.severity === 'high' ? 'border-l-red-500' : 'border-l-orange-500'
                }`}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{alert.title}</h3>
                        <p className="text-gray-700 mt-2">{alert.description}</p>
                        <p className="text-sm text-gray-500 mt-2">ਮਿਤੀ: {alert.date}</p>
                      </div>
                      <Badge className={alert.severity === 'high' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}>
                        {alert.severity === 'high' ? 'ਉੱਚ' : 'ਮੱਧਮ'}
                      </Badge>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button size="sm">ਐਕਸ਼ਨ ਲਓ</Button>
                      <Button size="sm" variant="outline">ਵੇਰਵਾ</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>ਮਾਸਿਕ ਰਿਪੋਰਟ</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>ਨਵੇਂ ਮਰੀਜ਼:</span>
                      <span className="font-semibold">23</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ਮੁਲਾਕਾਤਾਂ:</span>
                      <span className="font-semibold">156</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ਟੀਕਾਕਰਣ:</span>
                      <span className="font-semibold">67</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ਰੈਫਰਲ:</span>
                      <span className="font-semibold">12</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    <FileText className="w-4 h-4 mr-2" />
                    ਪੂਰੀ ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>ਪਿੰਡ-ਵਾਰ ਅੰਕੜੇ</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>ਰਾਜਪੁਰਾ:</span>
                      <span className="font-semibold">45 ਮਰੀਜ਼</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ਰਾਮਪੁਰਾ:</span>
                      <span className="font-semibold">38 ਮਰੀਜ਼</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ਸਿੰਘਪੁਰਾ:</span>
                      <span className="font-semibold">32 ਮਰੀਜ਼</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ਗੁਰਪੁਰਾ:</span>
                      <span className="font-semibold">41 ਮਰੀਜ਼</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    ਨਕਸ਼ਾ ਦੇਖੋ
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Offline Notice */}
        {!isOnline && (
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-800 text-sm">
              ਆਫਲਾਈਨ ਮੋਡ - ਸਥਾਨਕ ਡੇਟਾ ਦਿਖਾਇਆ ਜਾ ਰਿਹਾ ਹੈ। ਅਪਡੇਟ ਆਨਲਾਈਨ ਆਉਣ ਤੇ ਸਿੰਕ ਹੋਣਗੇ।
            </p>
          </div>
        )}
      </div>
    </div>
  );
}