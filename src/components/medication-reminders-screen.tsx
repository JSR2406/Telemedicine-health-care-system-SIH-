import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { ArrowLeft, Pill, Clock, Bell, Plus, Check, AlertCircle } from 'lucide-react';
import type { Prescription } from '../App';

interface MedicationRemindersScreenProps {
  prescriptions: Prescription[];
  onBack: () => void;
  isOnline: boolean;
}

interface MedicationReminder {
  id: string;
  medicineName: string;
  dosage: string;
  times: string[];
  duration: string;
  prescriptionId: string;
  active: boolean;
  taken?: { [key: string]: boolean };
}

export function MedicationRemindersScreen({ prescriptions, onBack, isOnline }: MedicationRemindersScreenProps) {
  const [reminders, setReminders] = useState<MedicationReminder[]>([
    {
      id: '1',
      medicineName: 'ਪੈਰਾਸੀਟਾਮੋਲ 500mg',
      dosage: '1 ਗੋਲੀ',
      times: ['8:00 AM', '2:00 PM', '8:00 PM'],
      duration: '3 ਦਿਨ',
      prescriptionId: '1',
      active: true,
      taken: {
        '8:00 AM': true,
        '2:00 PM': false,
        '8:00 PM': false
      }
    },
    {
      id: '2',
      medicineName: 'ਸੈਟਰੀਜ਼ਿਨ 10mg',
      dosage: '1 ਗੋਲੀ',
      times: ['10:00 PM'],
      duration: '5 ਦਿਨ',
      prescriptionId: '1',
      active: true,
      taken: {
        '10:00 PM': false
      }
    }
  ]);

  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(reminder => 
      reminder.id === id ? { ...reminder, active: !reminder.active } : reminder
    ));
  };

  const markAsTaken = (reminderId: string, time: string) => {
    setReminders(prev => prev.map(reminder => 
      reminder.id === reminderId ? {
        ...reminder,
        taken: { ...reminder.taken, [time]: true }
      } : reminder
    ));
  };

  const getCurrentTimeSlot = () => {
    const now = new Date();
    const hour = now.getHours();
    
    if (hour >= 6 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 18) return 'afternoon';
    if (hour >= 18 && hour < 22) return 'evening';
    return 'night';
  };

  const getTimeSlotIcon = (timeSlot: string) => {
    switch (timeSlot) {
      case 'morning': return '🌅';
      case 'afternoon': return '☀️';
      case 'evening': return '🌆';
      case 'night': return '🌙';
      default: return '⏰';
    }
  };

  const getNextMedication = () => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    let nextMed = null;
    let minDiff = Infinity;

    reminders.forEach(reminder => {
      if (!reminder.active) return;
      
      reminder.times.forEach(time => {
        const [hour, minute] = time.split(/[:\s]/);
        const timeInMinutes = parseInt(hour) * 60 + (parseInt(minute) || 0);
        const diff = timeInMinutes - currentTime;
        
        if (diff > 0 && diff < minDiff && !reminder.taken?.[time]) {
          minDiff = diff;
          nextMed = { reminder, time };
        }
      });
    });

    return nextMed;
  };

  const nextMedication = getNextMedication();
  const currentTimeSlot = getCurrentTimeSlot();

  return (
    <div className="min-h-screen p-4 pt-16">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-xl">ਦਵਾਈ ਰਿਮਾਈਂਡਰ (Medication Reminders)</h1>
            <p className="text-gray-600 text-sm">
              ਆਪਣੀਆਂ ਦਵਾਈਆਂ ਦਾ ਸਮਾਂ ਯਾਦ ਰੱਖੋ
            </p>
          </div>
        </div>

        {/* Next Medication Alert */}
        {nextMedication && (
          <Card className="mb-6 bg-blue-50 border-blue-200">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <Bell className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-blue-800">ਅਗਲੀ ਦਵਾਈ</h3>
                  <p className="text-blue-700">
                    {nextMedication.reminder.medicineName} - {nextMedication.time}
                  </p>
                  <p className="text-sm text-blue-600">
                    {nextMedication.reminder.dosage}
                  </p>
                </div>
                <Button 
                  onClick={() => markAsTaken(nextMedication.reminder.id, nextMedication.time)}
                  className="gap-2"
                >
                  <Check className="w-4 h-4" />
                  ਲਿਆ
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Today's Schedule */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              ਅੱਜ ਦਾ ਸ਼ਿਡਿਊਲ - {getTimeSlotIcon(currentTimeSlot)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {['morning', 'afternoon', 'evening', 'night'].map((timeSlot) => {
                const slotNames = {
                  morning: 'ਸਵੇਰ (6-12)',
                  afternoon: 'ਦੁਪਹਿਰ (12-6)',
                  evening: 'ਸ਼ਾਮ (6-10)',
                  night: 'ਰਾਤ (10-6)'
                };
                
                return (
                  <div key={timeSlot} className={`p-4 rounded-lg border-2 ${
                    currentTimeSlot === timeSlot ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200'
                  }`}>
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                      {getTimeSlotIcon(timeSlot)} {slotNames[timeSlot]}
                    </h4>
                    <div className="space-y-2">
                      {reminders.map(reminder => 
                        reminder.times
                          .filter(time => {
                            const hour = parseInt(time.split(':')[0]);
                            if (timeSlot === 'morning') return hour >= 6 && hour < 12;
                            if (timeSlot === 'afternoon') return hour >= 12 && hour < 18;
                            if (timeSlot === 'evening') return hour >= 18 && hour < 22;
                            return hour >= 22 || hour < 6;
                          })
                          .map(time => (
                            <div key={`${reminder.id}-${time}`} className={`p-2 rounded text-sm ${
                              reminder.taken?.[time] ? 'bg-green-100 text-green-800' : 'bg-white border'
                            }`}>
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-medium">{time}</p>
                                  <p className="text-xs">{reminder.medicineName}</p>
                                </div>
                                {reminder.taken?.[time] ? (
                                  <Check className="w-4 h-4 text-green-600" />
                                ) : (
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => markAsTaken(reminder.id, time)}
                                    className="text-xs"
                                  >
                                    ✓
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Active Reminders */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Pill className="w-5 h-5" />
              ਸਰਗਰਮ ਰਿਮਾਈਂਡਰ
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reminders.map((reminder) => (
                <div key={reminder.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold">{reminder.medicineName}</h3>
                    <p className="text-sm text-gray-600">
                      {reminder.dosage} - {reminder.times.join(', ')}
                    </p>
                    <p className="text-sm text-gray-500">ਮਿਆਦ: {reminder.duration}</p>
                    <div className="flex gap-2 mt-2">
                      {reminder.times.map(time => (
                        <Badge 
                          key={time} 
                          variant={reminder.taken?.[time] ? "default" : "outline"}
                          className={reminder.taken?.[time] ? "bg-green-100 text-green-800" : ""}
                        >
                          {time} {reminder.taken?.[time] ? '✓' : ''}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={reminder.active}
                      onCheckedChange={() => toggleReminder(reminder.id)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Add from Prescriptions */}
        {prescriptions.length > 0 && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>ਨੁਸਖਿਆਂ ਤੋਂ ਰਿਮਾਈਂਡਰ ਜੋੜੋ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {prescriptions.slice(0, 2).map((prescription) => (
                  <div key={prescription.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium">{prescription.doctorName}</h4>
                      <p className="text-sm text-gray-600">{prescription.date}</p>
                      <p className="text-sm text-gray-600">
                        {prescription.medicines.length} ਦਵਾਈਆਂ
                      </p>
                    </div>
                    <Button size="sm" className="gap-2">
                      <Plus className="w-4 h-4" />
                      ਜੋੜੋ
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Settings */}
        <Card>
          <CardHeader>
            <CardTitle>ਰਿਮਾਈਂਡਰ ਸੈਟਿੰਗਜ਼</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">ਸਾਊਂਡ ਨੋਟੀਫਿਕੇਸ਼ਨ</p>
                  <p className="text-sm text-gray-600">ਦਵਾਈ ਦਾ ਸਮਾਂ ਆਉਣ ਤੇ ਆਵਾਜ਼</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">ਸਨੂਜ਼ ਫੀਚਰ</p>
                  <p className="text-sm text-gray-600">5 ਮਿੰਟ ਬਾਅਦ ਦੁਬਾਰਾ ਯਾਦ ਦਿਵਾਉਣਾ</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">ਮਿਸ ਡੋਜ਼ ਅਲਰਟ</p>
                  <p className="text-sm text-gray-600">ਛੁਟੀ ਦਵਾਈ ਦੀ ਚੇਤਾਵਨੀ</p>
                </div>
                <Switch defaultChecked />
              </div>

              {!isOnline && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    <p className="text-amber-800 text-sm">
                      ਆਫਲਾਈਨ ਮੋਡ - ਰਿਮਾਈਂਡਰ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਕੰਮ ਕਰਨਗੇ
                    </p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}