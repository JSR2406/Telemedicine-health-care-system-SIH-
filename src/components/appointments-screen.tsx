import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft, Calendar as CalendarIcon, Clock, Video, Phone, MapPin, Plus } from 'lucide-react';
import type { Appointment, Doctor } from '../App';

interface AppointmentsScreenProps {
  appointments: Appointment[];
  doctors: Doctor[];
  onSchedule: (appointment: Appointment) => void;
  onBack: () => void;
  isOnline: boolean;
}

export function AppointmentsScreen({ appointments, doctors, onSchedule, onBack, isOnline }: AppointmentsScreenProps) {
  const [showScheduler, setShowScheduler] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedType, setSelectedType] = useState<'video' | 'audio' | 'in-person'>('video');

  // Mock appointments data
  const mockAppointments: Appointment[] = appointments.length > 0 ? appointments : [
    {
      id: '1',
      doctorId: '1',
      doctorName: 'Dr. Rajvir Singh',
      date: '2024-12-20',
      time: '10:00 AM',
      type: 'video',
      status: 'scheduled',
      symptoms: 'ਰੁਟੀਨ ਚੈਕਅਪ'
    },
    {
      id: '2',
      doctorId: '2',
      doctorName: 'Dr. Preet Kaur',
      date: '2024-12-18',
      time: '2:00 PM',
      type: 'video',
      status: 'completed'
    }
  ];

  const availableTimes = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'
  ];

  const handleScheduleAppointment = () => {
    if (!selectedDate || !selectedDoctor || !selectedTime) return;

    const doctor = doctors.find(d => d.id === selectedDoctor);
    if (!doctor) return;

    const newAppointment: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      doctorId: selectedDoctor,
      doctorName: doctor.name,
      date: selectedDate.toISOString().split('T')[0],
      time: selectedTime,
      type: selectedType,
      status: 'scheduled'
    };

    onSchedule(newAppointment);
    setShowScheduler(false);
    setSelectedDoctor('');
    setSelectedTime('');
  };

  const getAppointmentTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-4 h-4" />;
      case 'audio': return <Phone className="w-4 h-4" />;
      case 'in-person': return <MapPin className="w-4 h-4" />;
      default: return <Video className="w-4 h-4" />;
    }
  };

  const getAppointmentTypeText = (type: string) => {
    switch (type) {
      case 'video': return 'ਵੀਡੀਓ ਕਾਲ';
      case 'audio': return 'ਫੋਨ ਕਾਲ';
      case 'in-person': return 'ਮਿਲਣਾ';
      default: return 'ਵੀਡੀਓ ਕਾਲ';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-600';
      case 'completed': return 'bg-green-100 text-green-600';
      case 'cancelled': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'scheduled': return 'ਤਿਆਰ ਕੀਤੀ';
      case 'completed': return 'ਪੂਰੀ ਹੋਈ';
      case 'cancelled': return 'ਰੱਦ ਕੀਤੀ';
      default: return 'ਅਣਜਾਣ';
    }
  };

  if (showScheduler) {
    return (
      <div className="min-h-screen p-4 pt-16">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" size="icon" onClick={() => setShowScheduler(false)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl">ਮੁਲਾਕਾਤ ਤਿਆਰ ਕਰੋ (Schedule Appointment)</h1>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>ਨਵੀਂ ਮੁਲਾਕਾਤ</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Doctor Selection */}
              <div>
                <label className="block text-sm font-medium mb-2">ਡਾਕਟਰ ਚੁਣੋ</label>
                <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                  <SelectTrigger>
                    <SelectValue placeholder="ਡਾਕਟਰ ਚੁਣੋ..." />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.filter(d => d.available).map(doctor => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Date Selection */}
              <div>
                <label className="block text-sm font-medium mb-2">ਮਿਤੀ ਚੁਣੋ</label>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date()}
                  className="rounded-md border"
                />
              </div>

              {/* Time Selection */}
              <div>
                <label className="block text-sm font-medium mb-2">ਸਮਾਂ ਚੁਣੋ</label>
                <Select value={selectedTime} onValueChange={setSelectedTime}>
                  <SelectTrigger>
                    <SelectValue placeholder="ਸਮਾਂ ਚੁਣੋ..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableTimes.map(time => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Appointment Type */}
              <div>
                <label className="block text-sm font-medium mb-2">ਮੁਲਾਕਾਤ ਦੀ ਕਿਸਮ</label>
                <Select value={selectedType} onValueChange={(value) => setSelectedType(value as any)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="video">ਵੀਡੀਓ ਕਾਲ</SelectItem>
                    <SelectItem value="audio">ਫੋਨ ਕਾਲ</SelectItem>
                    <SelectItem value="in-person">ਮਿਲਣਾ</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {!isOnline && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-amber-800 text-sm">
                    ਆਫਲਾਈਨ ਮੋਡ - ਮੁਲਾਕਾਤ ਸੇਵ ਹੋਵੇਗੀ ਅਤੇ ਆਨਲਾਈਨ ਆਉਣ ਤੇ ਸਿੰਕ ਹੋਵੇਗੀ
                  </p>
                </div>
              )}

              <Button 
                onClick={handleScheduleAppointment}
                className="w-full"
                disabled={!selectedDate || !selectedDoctor || !selectedTime}
              >
                ਮੁਲਾਕਾਤ ਤਿਆਰ ਕਰੋ
              </Button>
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
          <div className="flex-1">
            <h1 className="text-xl">ਮੇਰੀਆਂ ਮੁਲਾਕਾਤਾਂ (My Appointments)</h1>
            <p className="text-gray-600 text-sm">
              ਤੁਹਾਡੀਆਂ ਸਾਰੀਆਂ ਮੁਲਾਕਾਤਾਂ
            </p>
          </div>
          <Button onClick={() => setShowScheduler(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            ਨਵੀਂ
          </Button>
        </div>

        {/* Offline Notice */}
        {!isOnline && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-800 text-sm">
              ਆਫਲਾਈਨ ਮੋਡ - ਸਥਾਨਕ ਮੁਲਾਕਾਤਾਂ ਦਿਖਾਈ ਜਾ ਰਹੀਆਂ ਹਨ
            </p>
          </div>
        )}

        {/* Upcoming Appointments */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">ਆਉਣ ਵਾਲੀਆਂ ਮੁਲਾਕਾਤਾਂ</h2>
          <div className="space-y-4">
            {mockAppointments.filter(apt => apt.status === 'scheduled').map((appointment) => (
              <Card key={appointment.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4 flex-1">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        {getAppointmentTypeIcon(appointment.type)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{appointment.doctorName}</h3>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <CalendarIcon className="w-4 h-4" />
                            <span>{appointment.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{appointment.time}</span>
                          </div>
                        </div>
                        <div className="mt-2">
                          <Badge variant="outline" className="gap-1">
                            {getAppointmentTypeIcon(appointment.type)}
                            {getAppointmentTypeText(appointment.type)}
                          </Badge>
                        </div>
                        {appointment.symptoms && (
                          <p className="text-sm text-gray-600 mt-2">
                            ਲੱਛਣ: {appointment.symptoms}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(appointment.status)}>
                        {getStatusText(appointment.status)}
                      </Badge>
                      <div className="mt-3 space-y-2">
                        <Button size="sm" className="w-full">
                          ਸ਼ਾਮਲ ਹੋਵੋ
                        </Button>
                        <Button variant="outline" size="sm" className="w-full">
                          ਰੱਦ ਕਰੋ
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Past Appointments */}
        <div>
          <h2 className="text-lg font-semibold mb-4">ਪੁਰਾਣੀਆਂ ਮੁਲਾਕਾਤਾਂ</h2>
          <div className="space-y-4">
            {mockAppointments.filter(apt => apt.status === 'completed').map((appointment) => (
              <Card key={appointment.id} className="opacity-75">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4 flex-1">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        {getAppointmentTypeIcon(appointment.type)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold">{appointment.doctorName}</h3>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <CalendarIcon className="w-4 h-4" />
                            <span>{appointment.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{appointment.time}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(appointment.status)}>
                        {getStatusText(appointment.status)}
                      </Badge>
                      <div className="mt-3">
                        <Button variant="outline" size="sm">
                          ਵੇਰਵਾ ਦੇਖੋ
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {mockAppointments.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CalendarIcon className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-semibold mb-2">ਕੋਈ ਮੁਲਾਕਾਤ ਨਹੀਂ</h3>
              <p className="text-gray-600 mb-4">
                ਤੁਹਾਡੇ ਪਾਸ ਅਜੇ ਕੋਈ ਮੁਲਾਕਾਤ ਨਹੀਂ ਹੈ
              </p>
              <Button onClick={() => setShowScheduler(true)}>
                ਪਹਿਲੀ ਮੁਲਾਕਾਤ ਤਿਆਰ ਕਰੋ
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}