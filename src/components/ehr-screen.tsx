import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { 
  ArrowLeft, 
  FileText, 
  Upload, 
  Download, 
  Calendar, 
  User, 
  Heart, 
  Pill, 
  Activity,
  Shield,
  Eye,
  Lock,
  Plus,
  Search,
  Filter,
  Clock
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EHRScreenProps {
  userLanguage: 'punjabi' | 'hindi' | 'english';
  onBack: () => void;
  isOnline: boolean;
  userId: string;
}

interface HealthRecord {
  id: string;
  date: string;
  type: 'consultation' | 'prescription' | 'lab-report' | 'vaccination' | 'surgery' | 'scan';
  title: string;
  doctorName?: string;
  hospital?: string;
  description: string;
  documents?: DocumentRecord[];
  medications?: MedicationRecord[];
  vitals?: VitalRecord[];
  priority: 'low' | 'medium' | 'high';
}

interface DocumentRecord {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'report';
  url: string;
  uploadDate: string;
  size: string;
}

interface MedicationRecord {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  status: 'active' | 'completed' | 'discontinued';
}

interface VitalRecord {
  type: string;
  value: string;
  unit: string;
  date: string;
  status: 'normal' | 'abnormal' | 'critical';
}

export function EHRScreen({ userLanguage, onBack, isOnline, userId }: EHRScreenProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedRecord, setSelectedRecord] = useState<HealthRecord | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const translations = {
    punjabi: {
      title: 'ਸਿਹਤ ਰਿਕਾਰਡ',
      subtitle: 'ਤੁਹਾਡੇ ਮੈਡੀਕਲ ਰਿਕਾਰਡ ਦਾ ਪੂਰਾ ਵੇਰਵਾ',
      overview: 'ਸੰਖੇਪ',
      records: 'ਰਿਕਾਰਡ',
      documents: 'ਦਸਤਾਵੇਜ਼',
      medications: 'ਦਵਾਈਆਂ',
      vitals: 'ਵਾਇਟਲ',
      timeline: 'ਸਮਾਂਸੀਮਾ',
      recentRecords: 'ਤਾਜ਼ੇ ਰਿਕਾਰਡ',
      uploadDocument: 'ਦਸਤਾਵੇਜ਼ ਅਪਲੋਡ ਕਰੋ',
      download: 'ਡਾਊਨਲੋਡ',
      search: 'ਖੋਜ',
      filter: 'ਫਿਲਟਰ',
      all: 'ਸਾਰੇ',
      consultation: 'ਸਲਾਹ',
      prescription: 'ਨੁਸਖਾ',
      labReport: 'ਲੈਬ ਰਿਪੋਰਟ',
      vaccination: 'ਟੀਕਾਕਰਣ',
      surgery: 'ਸਰਜਰੀ',
      scan: 'ਸਕੈਨ',
      viewDetails: 'ਵੇਰਵੇ ਵੇਖੋ',
      secureStorage: 'ਸੁਰੱਖਿਤ ਸਟੋਰੇਜ',
      encrypted: 'ਐਨਕ੍ਰਿਪਟਿਡ',
      lastUpdated: 'ਆਖਰੀ ਅਪਡੇਟ'
    },
    hindi: {
      title: 'स्वास्थ्य रिकॉर्ड',
      subtitle: 'आपके मेडिकल रिकॉर्ड का पूरा विवरण',
      overview: 'सारांश',
      records: 'रिकॉर्ड',
      documents: 'दस्तावेज',
      medications: 'दवाइयां',
      vitals: 'वाइटल',
      timeline: 'समयसीमा',
      recentRecords: 'हाल के रिकॉर्ड',
      uploadDocument: 'दस्तावेज अपलोड करें',
      download: 'डाउनलोड',
      search: 'खोज',
      filter: 'फिल्टर',
      all: 'सभी',
      consultation: 'परामर्श',
      prescription: 'नुस्खा',
      labReport: 'लैब रिपोर्ट',
      vaccination: 'टीकाकरण',
      surgery: 'सर्जरी',
      scan: 'स्कैन',
      viewDetails: 'विवरण देखें',
      secureStorage: 'सुरक्षित स्टोरेज',
      encrypted: 'एन्क्रिप्टेड',
      lastUpdated: 'अंतिम अपडेट'
    },
    english: {
      title: 'Health Records',
      subtitle: 'Complete overview of your medical records',
      overview: 'Overview',
      records: 'Records',
      documents: 'Documents',
      medications: 'Medications',
      vitals: 'Vitals',
      timeline: 'Timeline',
      recentRecords: 'Recent Records',
      uploadDocument: 'Upload Document',
      download: 'Download',
      search: 'Search',
      filter: 'Filter',
      all: 'All',
      consultation: 'Consultation',
      prescription: 'Prescription',
      labReport: 'Lab Report',
      vaccination: 'Vaccination',
      surgery: 'Surgery',
      scan: 'Scan',
      viewDetails: 'View Details',
      secureStorage: 'Secure Storage',
      encrypted: 'Encrypted',
      lastUpdated: 'Last Updated'
    }
  };

  const t = translations[userLanguage];

  // Mock health records data
  const mockHealthRecords: HealthRecord[] = [
    {
      id: '1',
      date: '2024-03-15',
      type: 'consultation',
      title: 'General Checkup',
      doctorName: 'Dr. Rajvir Singh',
      hospital: 'Civil Hospital, Amritsar',
      description: 'Regular health checkup with blood pressure and general examination',
      vitals: [
        { type: 'Blood Pressure', value: '120/80', unit: 'mmHg', date: '2024-03-15', status: 'normal' },
        { type: 'Temperature', value: '98.6', unit: '°F', date: '2024-03-15', status: 'normal' }
      ],
      priority: 'low'
    },
    {
      id: '2',
      date: '2024-03-10',
      type: 'prescription',
      title: 'Medication for Hypertension',
      doctorName: 'Dr. Preet Kaur',
      description: 'Prescribed medication for blood pressure control',
      medications: [
        { name: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', duration: '30 days', status: 'active' },
        { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', duration: '30 days', status: 'active' }
      ],
      priority: 'medium'
    },
    {
      id: '3',
      date: '2024-03-05',
      type: 'lab-report',
      title: 'Blood Test Results',
      hospital: 'PathLab, Amritsar',
      description: 'Complete blood count and lipid profile',
      documents: [
        { 
          id: 'd1', 
          name: 'Blood_Test_Report.pdf', 
          type: 'pdf', 
          url: '#', 
          uploadDate: '2024-03-05',
          size: '2.4 MB'
        }
      ],
      priority: 'high'
    }
  ];

  const getRecordIcon = (type: string) => {
    switch (type) {
      case 'consultation': return <User className="h-4 w-4" />;
      case 'prescription': return <Pill className="h-4 w-4" />;
      case 'lab-report': return <FileText className="h-4 w-4" />;
      case 'vaccination': return <Shield className="h-4 w-4" />;
      case 'surgery': return <Activity className="h-4 w-4" />;
      case 'scan': return <Eye className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const getVitalStatus = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-600 dark:text-red-400';
      case 'abnormal': return 'text-yellow-600 dark:text-yellow-400';
      case 'normal': return 'text-green-600 dark:text-green-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const filteredRecords = mockHealthRecords.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || record.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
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
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
              <Lock className="h-3 w-3 mr-1" />
              {t.encrypted}
            </Badge>
          </div>
        </div>

        {/* Security Notice */}
        <Card className="mb-6 border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="font-medium text-blue-800 dark:text-blue-300">{t.secureStorage}</p>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  All your health data is encrypted and securely stored with ABHA compliance
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">{t.overview}</TabsTrigger>
            <TabsTrigger value="records">{t.records}</TabsTrigger>
            <TabsTrigger value="documents">{t.documents}</TabsTrigger>
            <TabsTrigger value="medications">{t.medications}</TabsTrigger>
            <TabsTrigger value="vitals">{t.vitals}</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Total Records
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockHealthRecords.length}</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t.lastUpdated}: Today</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Pill className="h-4 w-4" />
                    Active Medications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Currently prescribed</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Last Checkup
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">5</div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">days ago</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Records */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  {t.recentRecords}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockHealthRecords.slice(0, 3).map((record) => (
                    <div key={record.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                          {getRecordIcon(record.type)}
                        </div>
                        <div>
                          <h4 className="font-medium">{record.title}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {record.doctorName || record.hospital} • {record.date}
                          </p>
                        </div>
                      </div>
                      <Badge className={getPriorityColor(record.priority)}>
                        {record.priority}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Records Tab */}
          <TabsContent value="records" className="space-y-6">
            {/* Search and Filter */}
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search records..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg bg-white dark:bg-gray-800"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-4 py-2 border rounded-lg bg-white dark:bg-gray-800"
              >
                <option value="all">{t.all}</option>
                <option value="consultation">{t.consultation}</option>
                <option value="prescription">{t.prescription}</option>
                <option value="lab-report">{t.labReport}</option>
                <option value="vaccination">{t.vaccination}</option>
              </select>
            </div>

            {/* Records List */}
            <div className="space-y-4">
              {filteredRecords.map((record) => (
                <Card key={record.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4 flex-1">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                          {getRecordIcon(record.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-medium">{record.title}</h3>
                            <Badge className={getPriorityColor(record.priority)}>
                              {record.priority}
                            </Badge>
                          </div>
                          <p className="text-gray-600 dark:text-gray-300 mb-2">{record.description}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {record.date}
                            </span>
                            {record.doctorName && (
                              <span className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                {record.doctorName}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        {t.viewDetails}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Medical Documents</h3>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Upload className="h-4 w-4 mr-2" />
                {t.uploadDocument}
              </Button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockHealthRecords.flatMap(record => record.documents || []).map((doc) => (
                <Card key={doc.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3 mb-3">
                      <FileText className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{doc.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{doc.size}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Download className="h-3 w-3 mr-1" />
                        {t.download}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Medications Tab */}
          <TabsContent value="medications" className="space-y-6">
            <div className="space-y-4">
              {mockHealthRecords.flatMap(record => record.medications || []).map((med, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-4">
                        <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                          <Pill className="h-5 w-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <h3 className="font-medium">{med.name}</h3>
                          <p className="text-gray-600 dark:text-gray-300">{med.dosage} • {med.frequency}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">Duration: {med.duration}</p>
                        </div>
                      </div>
                      <Badge 
                        className={med.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300' : 
                                  med.status === 'completed' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300' :
                                  'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300'}
                      >
                        {med.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Vitals Tab */}
          <TabsContent value="vitals" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {mockHealthRecords.flatMap(record => record.vitals || []).map((vital, index) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Heart className="h-5 w-5 text-red-500" />
                        <div>
                          <h3 className="font-medium">{vital.type}</h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{vital.date}</p>
                        </div>
                      </div>
                      <Badge className={`${getVitalStatus(vital.status)} bg-transparent border-current`}>
                        {vital.status}
                      </Badge>
                    </div>
                    <div className="text-2xl font-bold">
                      {vital.value} {vital.unit}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}