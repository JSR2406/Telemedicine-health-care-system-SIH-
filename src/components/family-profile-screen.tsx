import React, { useState, useCallback } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { ArrowLeft, Plus, Users, User, Heart, Calendar, Edit, Trash2 } from 'lucide-react';
import type { User as MainUser, FamilyMember } from '../App';

interface FamilyProfileScreenProps {
  user: MainUser;
  onBack: () => void;
  onUserUpdate: (user: MainUser) => void;
  onSelectMember: (member: FamilyMember | null) => void;
  isOnline: boolean;
}

export function FamilyProfileScreen({ user, onBack, onUserUpdate, onSelectMember, isOnline }: FamilyProfileScreenProps) {
  // Language text helper
  const getText = useCallback((punjabi: string, hindi: string, english: string) => {
    switch (user.language) {
      case 'punjabi': return punjabi;
      case 'hindi': return hindi;
      case 'english': return english;
      default: return english;
    }
  }, [user.language]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [newMember, setNewMember] = useState({
    name: '',
    relationship: '',
    age: '',
    gender: 'male' as 'male' | 'female' | 'other'
  });

  const relationships = [
    'ਪਤੀ (Husband)', 'ਪਤਨੀ (Wife)', 'ਪੁੱਤਰ (Son)', 'ਧੀ (Daughter)',
    'ਮਾਂ (Mother)', 'ਪਿਤਾ (Father)', 'ਭਰਾ (Brother)', 'ਭੈਣ (Sister)',
    'ਦਾਦਾ ਜੀ (Grandfather)', 'ਦਾਦੀ ਜੀ (Grandmother)', 'ਹੋਰ (Other)'
  ];

  const handleAddMember = () => {
    if (!newMember.name || !newMember.relationship || !newMember.age) return;

    const familyMember: FamilyMember = {
      id: Math.random().toString(36).substr(2, 9),
      name: newMember.name,
      relationship: newMember.relationship,
      age: parseInt(newMember.age),
      gender: newMember.gender,
      medicalHistory: [],
      vitals: []
    };

    const updatedUser = {
      ...user,
      familyMembers: [...(user.familyMembers || []), familyMember]
    };

    onUserUpdate(updatedUser);
    setNewMember({ name: '', relationship: '', age: '', gender: 'male' });
    setShowAddForm(false);
  };

  const handleDeleteMember = (memberId: string) => {
    if (confirm('ਕੀ ਤੁਸੀਂ ਇਸ ਮੈਂਬਰ ਨੂੰ ਹਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ?')) {
      const updatedUser = {
        ...user,
        familyMembers: user.familyMembers?.filter(m => m.id !== memberId) || []
      };
      onUserUpdate(updatedUser);
    }
  };

  const getAgeGroup = (age: number) => {
    if (age < 13) return 'ਬੱਚਾ';
    if (age < 20) return 'ਨੌਜਵਾਨ';
    if (age < 60) return 'ਬਾਲਗ';
    return 'ਬਜ਼ੁਰਗ';
  };

  const getGenderIcon = (gender: string) => {
    switch (gender) {
      case 'male': return '👨';
      case 'female': return '👩';
      default: return '👤';
    }
  };

  if (showAddForm) {
    return (
      <div className="min-h-screen p-4 pt-16 medical-bg">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Button variant="ghost" size="icon" onClick={() => setShowAddForm(false)}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl">ਨਵਾਂ ਪਰਿਵਾਰਕ ਮੈਂਬਰ ਜੋੜੋ</h1>
          </div>

          <Card className="medical-card">
            <CardHeader>
              <CardTitle>ਮੈਂਬਰ ਦੀ ਜਾਣਕਾਰੀ</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">ਨਾਮ (Name)</label>
                <Input
                  value={newMember.name}
                  onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                  placeholder="ਨਾਮ ਦਾਖਲ ਕਰੋ"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">ਰਿਸ਼ਤਾ (Relationship)</label>
                <Select value={newMember.relationship} onValueChange={(value) => setNewMember({...newMember, relationship: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="ਰਿਸ਼ਤਾ ਚੁਣੋ..." />
                  </SelectTrigger>
                  <SelectContent>
                    {relationships.map(rel => (
                      <SelectItem key={rel} value={rel}>
                        {rel}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">ਉਮਰ (Age)</label>
                  <Input
                    type="number"
                    value={newMember.age}
                    onChange={(e) => setNewMember({...newMember, age: e.target.value})}
                    placeholder="ਉਮਰ"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">ਲਿੰਗ (Gender)</label>
                  <Select value={newMember.gender} onValueChange={(value) => setNewMember({...newMember, gender: value as any})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">ਮਰਦ (Male)</SelectItem>
                      <SelectItem value="female">ਔਰਤ (Female)</SelectItem>
                      <SelectItem value="other">ਹੋਰ (Other)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {!isOnline && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-amber-800 text-sm">
                    ਆਫਲਾਈਨ ਮੋਡ - ਡੇਟਾ ਆਨਲਾਈਨ ਆਉਣ ਤੇ ਸਿੰਕ ਹੋਵੇਗਾ
                  </p>
                </div>
              )}

              <Button onClick={handleAddMember} className="w-full" disabled={!newMember.name || !newMember.relationship || !newMember.age}>
                ਮੈਂਬਰ ਜੋੜੋ
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pt-16 medical-bg">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-xl">
              {getText('ਪਰਿਵਾਰਕ ਪ੍ਰੋਫਾਇਲ', 'पारिवारिक प्रोफाइल', 'Family Profile')}
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              {getText(
                'ਪਰਿਵਾਰ ਦੇ ਸਾਰੇ ਮੈਂਬਰਾਂ ਦੀ ਸਿਹਤ ਦੀ ਦੇਖਭਾਲ',
                'परिवार के सभी सदस्यों की स्वास्थ्य देखभाल',
                'Healthcare for all family members'
              )}
            </p>
          </div>
          <Button onClick={() => setShowAddForm(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            ਨਵਾਂ ਮੈਂਬਰ
          </Button>
        </div>

        {/* Main User Card */}
        <Card className="medical-card mb-6 border-2 border-blue-200 dark:border-blue-700">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-lg">{user.name}</h3>
                  <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                    ਮੁੱਖ ਯੂਜ਼ਰ
                  </Badge>
                </div>
                <p className="text-gray-600 dark:text-gray-300">📞 {user.phone}</p>
                <p className="text-sm text-gray-500">
                  {user.language === 'punjabi' ? 'ਪੰਜਾਬੀ' : 
                   user.language === 'hindi' ? 'हिंदी' : 'English'}
                </p>
              </div>
              <Button 
                onClick={() => onSelectMember(null)} 
                className="gap-2"
              >
                <Heart className="w-4 h-4" />
                ਸਿਹਤ ਦੇਖੋ
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Family Members */}
        <div className="space-y-4">
          {user.familyMembers && user.familyMembers.length > 0 ? (
            user.familyMembers.map((member) => (
              <Card key={member.id} className="medical-card hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-xl">
                      {getGenderIcon(member.gender)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{member.name}</h3>
                        <Badge variant="outline">
                          {getAgeGroup(member.age)}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {member.relationship} • {member.age} ਸਾਲ
                      </p>
                      <div className="flex gap-4 mt-2 text-xs text-gray-500">
                        <span>📋 {member.medicalHistory.length} ਰਿਕਾਰਡ</span>
                        <span>💓 {member.vitals.length} ਵਾਇਟਲ</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        onClick={() => onSelectMember(member)}
                        className="gap-1"
                      >
                        <Heart className="w-3 h-3" />
                        ਸਿਹਤ
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setEditingMember(member)}
                        className="gap-1"
                      >
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleDeleteMember(member.id)}
                        className="gap-1 text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="medical-card text-center py-12">
              <CardContent>
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-semibold mb-2">ਕੋਈ ਪਰਿਵਾਰਕ ਮੈਂਬਰ ਨਹੀਂ</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  ਆਪਣੇ ਪਰਿਵਾਰ ਦੇ ਮੈਂਬਰ ਜੋੜੋ ਅਤੇ ਸਭ ਦੀ ਸਿਹਤ ਦੀ ਦੇਖਭਾਲ ਕਰੋ
                </p>
                <Button onClick={() => setShowAddForm(true)}>
                  ਪਹਿਲਾ ਮੈਂਬਰ ਜੋੜੋ
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Family Health Summary */}
        {user.familyMembers && user.familyMembers.length > 0 && (
          <Card className="medical-card mt-8">
            <CardHeader>
              <CardTitle>ਪਰਿਵਾਰਕ ਸਿਹਤ ਸਾਰਾਂਸ਼</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {(user.familyMembers?.length || 0) + 1}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">ਕੁੱਲ ਮੈਂਬਰ</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {user.familyMembers?.filter(m => m.age < 18).length || 0}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">ਬੱਚੇ</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {user.familyMembers?.filter(m => m.age >= 60).length || 0}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">ਬਜ਼ੁਰਗ</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    {user.familyMembers?.reduce((acc, m) => acc + m.medicalHistory.length, 0) || 0}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">ਰਿਕਾਰਡ</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}