import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ArrowLeft, Plus, TrendingUp, TrendingDown, Heart, Thermometer, Scale, Droplets } from 'lucide-react';
import type { Vital } from '../App';

interface VitalsScreenProps {
  vitals: Vital[];
  onAddVital: (vital: Vital) => void;
  onBack: () => void;
  isOnline: boolean;
}

export function VitalsScreen({ vitals, onAddVital, onBack, isOnline }: VitalsScreenProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newVital, setNewVital] = useState({
    type: '',
    value: '',
    notes: ''
  });

  // Mock vitals data if none exist
  const mockVitals: Vital[] = vitals.length > 0 ? vitals : [
    {
      id: '1',
      date: '2024-12-15',
      type: 'blood-pressure',
      value: '120/80',
      unit: 'mmHg',
      notes: 'ਸਵੇਰ ਦਾ ਨਾਪ'
    },
    {
      id: '2',
      date: '2024-12-15',
      type: 'weight',
      value: '68',
      unit: 'kg',
      notes: 'ਨਾਸ਼ਤੇ ਤੋਂ ਪਹਿਲਾਂ'
    },
    {
      id: '3',
      date: '2024-12-14',
      type: 'temperature',
      value: '98.6',
      unit: '°F',
      notes: 'ਸਾਧਾਰਣ'
    },
    {
      id: '4',
      date: '2024-12-13',
      type: 'blood-sugar',
      value: '110',
      unit: 'mg/dL',
      notes: 'ਖਾਲੀ ਪੇਟ'
    }
  ];

  const vitalTypes = [
    { id: 'blood-pressure', name: 'ਬਲੱਡ ਪ੍ਰੈਸ਼ਰ', icon: Heart, unit: 'mmHg', normalRange: '90-140/60-90' },
    { id: 'temperature', name: 'ਤਾਪਮਾਨ', icon: Thermometer, unit: '°F', normalRange: '97-99°F' },
    { id: 'weight', name: 'ਭਾਰ', icon: Scale, unit: 'kg', normalRange: 'BMI 18.5-24.9' },
    { id: 'blood-sugar', name: 'ਬਲੱਡ ਸ਼ੂਗਰ', icon: Droplets, unit: 'mg/dL', normalRange: '70-100 mg/dL' }
  ];

  const getVitalIcon = (type: string) => {
    const vitalType = vitalTypes.find(v => v.id === type);
    const IconComponent = vitalType?.icon || Heart;
    return <IconComponent className="w-5 h-5" />;
  };

  const getVitalName = (type: string) => {
    return vitalTypes.find(v => v.id === type)?.name || type;
  };

  const getVitalColor = (type: string) => {
    switch (type) {
      case 'blood-pressure': return 'bg-red-100 text-red-600';
      case 'temperature': return 'bg-orange-100 text-orange-600';
      case 'weight': return 'bg-blue-100 text-blue-600';
      case 'blood-sugar': return 'bg-purple-100 text-purple-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getTrend = (type: string) => {
    const typeVitals = mockVitals.filter(v => v.type === type).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    if (typeVitals.length < 2) return null;
    
    const latest = parseFloat(typeVitals[0].value.split('/')[0]);
    const previous = parseFloat(typeVitals[1].value.split('/')[0]);
    
    if (latest > previous) return 'up';
    if (latest < previous) return 'down';
    return 'stable';
  };

  const handleAddVital = () => {
    if (!newVital.type || !newVital.value) return;

    const vital: Vital = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      type: newVital.type,
      value: newVital.value,
      unit: vitalTypes.find(v => v.id === newVital.type)?.unit || '',
      notes: newVital.notes
    };

    onAddVital(vital);
    setNewVital({ type: '', value: '', notes: '' });
    setShowAddForm(false);
  };

  if (showAddForm) {
    return (
      <div className="min-h-screen p-4 pt-16">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" size="icon" onClick={() => setShowAddForm(false)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl">ਨਵਾਂ ਵਾਇਟਲ ਜੋੜੋ</h1>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>ਸਿਹਤ ਮਾਪਦੰਡ ਦਰਜ ਕਰੋ</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">ਮਾਪਦੰਡ ਦੀ ਕਿਸਮ</label>
                <Select value={newVital.type} onValueChange={(value) => setNewVital({...newVital, type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="ਚੁਣੋ..." />
                  </SelectTrigger>
                  <SelectContent>
                    {vitalTypes.map(type => (
                      <SelectItem key={type.id} value={type.id}>
                        <div className="flex items-center gap-2">
                          {getVitalIcon(type.id)}
                          {type.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {newVital.type && (
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium mb-2">ਸਾਧਾਰਣ ਰੇਂਜ:</h4>
                  <p className="text-sm text-gray-700">
                    {vitalTypes.find(v => v.id === newVital.type)?.normalRange}
                  </p>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium">ਮੁੱਲ</label>
                <div className="flex gap-2">
                  <Input
                    value={newVital.value}
                    onChange={(e) => setNewVital({...newVital, value: e.target.value})}
                    placeholder={
                      newVital.type === 'blood-pressure' ? '120/80' :
                      newVital.type === 'temperature' ? '98.6' :
                      newVital.type === 'weight' ? '70' :
                      newVital.type === 'blood-sugar' ? '110' : 'ਮੁੱਲ ਦਾਖਲ ਕਰੋ'
                    }
                  />
                  {newVital.type && (
                    <div className="flex items-center px-3 bg-gray-100 rounded border text-sm">
                      {vitalTypes.find(v => v.id === newVital.type)?.unit}
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">ਟਿੱਪਣੀ (ਇਖਤਿਆਰੀ)</label>
                <Input
                  value={newVital.notes}
                  onChange={(e) => setNewVital({...newVital, notes: e.target.value})}
                  placeholder="ਜਿਵੇਂ: ਖਾਲੀ ਪੇਟ, ਸਵੇਰ ਦਾ ਨਾਪ..."
                />
              </div>

              <Button onClick={handleAddVital} className="w-full" disabled={!newVital.type || !newVital.value}>
                ਸੇਵ ਕਰੋ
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
            <h1 className="text-xl">ਸਿਹਤ ਮਾਪਦੰਡ (Vital Signs)</h1>
            <p className="text-gray-600 text-sm">
              ਆਪਣੇ ਸਿਹਤ ਮਾਪਦੰਡਾਂ ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ
            </p>
          </div>
          <Button onClick={() => setShowAddForm(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            ਨਵਾਂ
          </Button>
        </div>

        {/* Offline Notice */}
        {!isOnline && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-amber-800 text-sm">
              ਆਫਲਾਈਨ ਮੋਡ - ਸਥਾਨਕ ਡੇਟਾ ਦਿਖਾਇਆ ਜਾ ਰਿਹਾ ਹੈ
            </p>
          </div>
        )}

        {/* Current Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {vitalTypes.map((vitalType) => {
            const latestVital = mockVitals
              .filter(v => v.type === vitalType.id)
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
            
            const trend = getTrend(vitalType.id);
            const IconComponent = vitalType.icon;

            return (
              <Card key={vitalType.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getVitalColor(vitalType.id)}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    {trend && (
                      <div className={`flex items-center gap-1 ${
                        trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : 
                         trend === 'down' ? <TrendingDown className="w-4 h-4" /> : 
                         <div className="w-4 h-4" />}
                      </div>
                    )}
                  </div>
                  <h3 className="font-semibold text-sm">{vitalType.name}</h3>
                  {latestVital ? (
                    <>
                      <p className="text-xl font-bold">{latestVital.value} {latestVital.unit}</p>
                      <p className="text-xs text-gray-500">{latestVital.date}</p>
                    </>
                  ) : (
                    <p className="text-gray-500 text-sm">ਡੇਟਾ ਨਹੀਂ</p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Readings */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>ਹਾਲੀਆ ਮਾਪ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockVitals.slice(0, 8).map((vital) => (
                <div key={vital.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getVitalColor(vital.type)}`}>
                      {getVitalIcon(vital.type)}
                    </div>
                    <div>
                      <h4 className="font-medium">{getVitalName(vital.type)}</h4>
                      <p className="text-sm text-gray-600">{vital.date}</p>
                      {vital.notes && (
                        <p className="text-xs text-gray-500">{vital.notes}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-lg">{vital.value}</p>
                    <p className="text-sm text-gray-500">{vital.unit}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Health Ranges */}
        <Card>
          <CardHeader>
            <CardTitle>ਸਿਹਤਮੰਦ ਰੇਂਜ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {vitalTypes.map((vitalType) => {
                const IconComponent = vitalType.icon;
                return (
                  <div key={vitalType.id} className="p-4 border rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getVitalColor(vitalType.id)}`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <h4 className="font-medium">{vitalType.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{vitalType.normalRange}</p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {mockVitals.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-semibold mb-2">ਕੋਈ ਡੇਟਾ ਨਹੀਂ</h3>
              <p className="text-gray-600 mb-4">
                ਆਪਣੇ ਸਿਹਤ ਮਾਪਦੰਡ ਦਰਜ ਕਰਨਾ ਸ਼ੁਰੂ ਕਰੋ
              </p>
              <Button onClick={() => setShowAddForm(true)}>
                ਪਹਿਲਾ ਮਾਪ ਜੋੜੋ
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}