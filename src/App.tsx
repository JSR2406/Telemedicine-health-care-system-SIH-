import React, { useState, useEffect, Suspense, lazy } from 'react';
import { OfflineIndicator } from './components/offline-indicator';
import { BackendStatusIndicator } from './components/backend-status-indicator';
import { SafeComponentWrapper } from './components/safe-component-wrapper';
import { Toaster } from './components/ui/sonner';

// Lazy load components for better performance
const HomeScreen = lazy(() => import('./components/home-screen').then(module => ({ default: module.HomeScreen })));
const EnhancedHomeScreen = lazy(() => import('./components/enhanced-home-screen').then(module => ({ default: module.EnhancedHomeScreen })));
const AuthScreen = lazy(() => import('./components/auth-screen').then(module => ({ default: module.AuthScreen })));
const EnhancedAuthScreen = lazy(() => import('./components/enhanced-auth-screen').then(module => ({ default: module.EnhancedAuthScreen })));
const SymptomsScreen = lazy(() => import('./components/symptoms-screen').then(module => ({ default: module.SymptomsScreen })));
const DoctorsScreen = lazy(() => import('./components/doctors-screen').then(module => ({ default: module.DoctorsScreen })));
const EnhancedDoctorsScreen = lazy(() => import('./components/enhanced-doctors-screen').then(module => ({ default: module.EnhancedDoctorsScreen })));
const ConsultationScreen = lazy(() => import('./components/consultation-screen').then(module => ({ default: module.ConsultationScreen })));
const EnhancedConsultationScreen = lazy(() => import('./components/enhanced-consultation-screen').then(module => ({ default: module.EnhancedConsultationScreen })));
const PrescriptionsScreen = lazy(() => import('./components/prescriptions-screen').then(module => ({ default: module.PrescriptionsScreen })));
const MedicalHistoryScreen = lazy(() => import('./components/medical-history-screen').then(module => ({ default: module.MedicalHistoryScreen })));
const AppointmentsScreen = lazy(() => import('./components/appointments-screen').then(module => ({ default: module.AppointmentsScreen })));
const HealthEducationScreen = lazy(() => import('./components/health-education-screen').then(module => ({ default: module.HealthEducationScreen })));
const EmergencyScreen = lazy(() => import('./components/emergency-screen').then(module => ({ default: module.EmergencyScreen })));
const SettingsScreen = lazy(() => import('./components/settings-screen').then(module => ({ default: module.SettingsScreen })));
const CHWDashboard = lazy(() => import('./components/chw-dashboard').then(module => ({ default: module.CHWDashboard })));
const MedicationRemindersScreen = lazy(() => import('./components/medication-reminders-screen').then(module => ({ default: module.MedicationRemindersScreen })));
const VitalsScreen = lazy(() => import('./components/vitals-screen').then(module => ({ default: module.VitalsScreen })));
const FamilyProfileScreen = lazy(() => import('./components/family-profile-screen').then(module => ({ default: module.FamilyProfileScreen })));
const SymptomCheckerScreen = lazy(() => import('./components/symptom-checker-screen').then(module => ({ default: module.SymptomCheckerScreen })));
const PharmacyScreen = lazy(() => import('./components/pharmacy-screen').then(module => ({ default: module.PharmacyScreen })));
const OneClickConnect = lazy(() => import('./components/one-click-connect').then(module => ({ default: module.OneClickConnect })));
const HealthChatbotScreen = lazy(() => import('./components/health-chatbot-screen').then(module => ({ default: module.HealthChatbotScreen })));
const VeterinaryDiagnosisScreen = lazy(() => import('./components/veterinary-diagnosis-screen').then(module => ({ default: module.VeterinaryDiagnosisScreen })));
const FeedbackScreen = lazy(() => import('./components/feedback-screen').then(module => ({ default: module.FeedbackScreen })));
const EHRScreen = lazy(() => import('./components/ehr-screen').then(module => ({ default: module.EHRScreen })));

export type Screen = 'auth' | 'home' | 'symptoms' | 'doctors' | 'consultation' | 'prescriptions' | 'medical-history' | 'appointments' | 'health-education' | 'emergency' | 'settings' | 'chw-dashboard' | 'medication-reminders' | 'vitals' | 'family-profile' | 'symptom-checker' | 'doctor-dashboard' | 'pharmacy' | 'referral-system' | 'health-vault' | 'one-click-connect' | 'health-chatbot' | 'veterinary-diagnosis' | 'feedback' | 'ehr';

export interface User {
  id: string;
  name: string;
  phone: string;
  language: 'punjabi' | 'hindi' | 'english';
  aadharId?: string;
  abhaId?: string;
  isMainUser?: boolean;
  familyMembers?: FamilyMember[];
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  medicalHistory: MedicalRecord[];
  vitals: Vital[];
}

export interface ConnectionQuality {
  type: 'excellent' | 'good' | 'poor' | 'offline';
  bandwidth: number;
  latency: number;
}

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  distance: number;
  phone: string;
  medicines: {
    name: string;
    available: boolean;
    price: number;
  }[];
}

export interface Referral {
  id: string;
  patientId: string;
  fromDoctor: string;
  toHospital: string;
  reason: string;
  urgency: 'low' | 'medium' | 'high';
  date: string;
  status: 'pending' | 'completed';
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  available: boolean;
  languages: string[];
  image: string;
}

export interface Prescription {
  id: string;
  doctorName: string;
  date: string;
  medicines: {
    name: string;
    dosage: string;
    duration: string;
    instructions: string;
  }[];
  diagnosis: string;
  followUp?: string;
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  type: 'video' | 'audio' | 'in-person';
  status: 'scheduled' | 'completed' | 'cancelled';
  symptoms?: string;
}

export interface MedicalRecord {
  id: string;
  date: string;
  type: 'consultation' | 'prescription' | 'test' | 'vaccination';
  doctorName: string;
  diagnosis?: string;
  notes: string;
  attachments?: string[];
}

export interface Vital {
  id: string;
  date: string;
  type: 'blood-pressure' | 'temperature' | 'weight' | 'blood-sugar';
  value: string;
  unit: string;
  notes?: string;
}

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('auth');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [user, setUser] = useState<User | null>(null);
  const [symptoms, setSymptoms] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([]);
  const [vitals, setVitals] = useState<Vital[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [connectionQuality, setConnectionQuality] = useState<ConnectionQuality>({
    type: 'good',
    bandwidth: 1000,
    latency: 50
  });
  const [selectedFamilyMember, setSelectedFamilyMember] = useState<FamilyMember | null>(null);

  // Loading component for lazy-loaded screens
  const LoadingScreen = () => (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-lg text-gray-600 dark:text-gray-300">Loading...</p>
      </div>
    </div>
  );

  // Mock data
  const mockDoctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Rajvir Singh',
      specialty: 'General Medicine',
      experience: '8 years',
      rating: 4.8,
      available: true,
      languages: ['Punjabi', 'Hindi', 'English'],
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face'
    },
    {
      id: '2',
      name: 'Dr. Preet Kaur',
      specialty: 'Pediatrics',
      experience: '12 years',
      rating: 4.9,
      available: true,
      languages: ['Punjabi', 'Hindi'],
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face'
    },
    {
      id: '3',
      name: 'Dr. Amardeep Singh',
      specialty: 'Cardiology',
      experience: '15 years',
      rating: 4.7,
      available: false,
      languages: ['Punjabi', 'English'],
      image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face'
    }
  ];

  // Monitor online status and connection quality
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      // Simulate connection quality detection
      setConnectionQuality({
        type: 'good',
        bandwidth: Math.random() > 0.5 ? 1000 : 500,
        latency: Math.random() * 100
      });
    };
    const handleOffline = () => {
      setIsOnline(false);
      setConnectionQuality({
        type: 'offline',
        bandwidth: 0,
        latency: 0
      });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Simulate periodic connection quality checks
    const qualityCheck = setInterval(() => {
      if (isOnline) {
        const bandwidth = Math.random() * 2000;
        const latency = Math.random() * 200;
        setConnectionQuality({
          type: bandwidth > 1000 ? 'excellent' : bandwidth > 500 ? 'good' : 'poor',
          bandwidth,
          latency
        });
      }
    }, 10000);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      clearInterval(qualityCheck);
    };
  }, [isOnline]);

  // Apply dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setCurrentScreen('home');
  };

  const handleNavigation = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleSymptomsSubmit = (symptomsText: string) => {
    setSymptoms(symptomsText);
    setCurrentScreen('doctors');
  };

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setCurrentScreen('consultation');
  };

  const handleConsultationComplete = (prescription: Prescription) => {
    setPrescriptions(prev => [prescription, ...prev]);
    // Navigate to feedback screen after consultation
    setCurrentScreen('feedback');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 medical-bg">
      <OfflineIndicator isOnline={isOnline} connectionQuality={connectionQuality} />
      <div className="fixed top-4 right-4 z-50">
        <SafeComponentWrapper componentName="Backend Status" fallback={null}>
          <BackendStatusIndicator />
        </SafeComponentWrapper>
      </div>
      <Toaster />
      
      <Suspense fallback={<LoadingScreen />}>
        {currentScreen === 'auth' && (
          <SafeComponentWrapper 
            componentName="Enhanced Auth" 
            fallback={<AuthScreen onLogin={handleLogin} isOnline={isOnline} />}
          >
            <EnhancedAuthScreen onLogin={handleLogin} isOnline={isOnline} />
          </SafeComponentWrapper>
        )}
        
        {currentScreen === 'home' && (
          <SafeComponentWrapper 
            componentName="Enhanced Home" 
            fallback={<HomeScreen user={user!} onNavigate={handleNavigation} isOnline={isOnline} />}
          >
            <EnhancedHomeScreen 
              user={user!} 
              onNavigate={handleNavigation}
              isOnline={isOnline}
            />
          </SafeComponentWrapper>
        )}
        
        {currentScreen === 'symptoms' && (
          <SymptomsScreen 
            onSubmit={handleSymptomsSubmit}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'doctors' && (
          <SafeComponentWrapper 
            componentName="Enhanced Doctors" 
            fallback={
              <DoctorsScreen 
                doctors={mockDoctors}
                symptoms={symptoms}
                onDoctorSelect={handleDoctorSelect}
                onBack={() => setCurrentScreen('symptoms')}
                isOnline={isOnline}
                userLanguage={user?.language}
              />
            }
          >
            <EnhancedDoctorsScreen 
              symptoms={symptoms}
              onDoctorSelect={handleDoctorSelect}
              onBack={() => setCurrentScreen('symptoms')}
              isOnline={isOnline}
              userLanguage={user?.language}
            />
          </SafeComponentWrapper>
        )}
        
        {currentScreen === 'consultation' && selectedDoctor && (
          <SafeComponentWrapper 
            componentName="Enhanced Consultation" 
            fallback={
              <ConsultationScreen 
                doctor={selectedDoctor}
                symptoms={symptoms}
                onComplete={handleConsultationComplete}
                onBack={() => setCurrentScreen('doctors')}
                isOnline={isOnline}
                userLanguage={user?.language}
              />
            }
          >
            <EnhancedConsultationScreen 
              doctor={selectedDoctor}
              symptoms={symptoms}
              onComplete={handleConsultationComplete}
              onBack={() => setCurrentScreen('doctors')}
              isOnline={isOnline}
              userLanguage={user?.language}
              connectionQuality={connectionQuality}
            />
          </SafeComponentWrapper>
        )}
        
        {currentScreen === 'prescriptions' && (
          <PrescriptionsScreen 
            prescriptions={prescriptions}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'medical-history' && (
          <MedicalHistoryScreen 
            records={medicalRecords}
            prescriptions={prescriptions}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'appointments' && (
          <AppointmentsScreen 
            appointments={appointments}
            doctors={mockDoctors}
            onSchedule={(appointment) => setAppointments(prev => [...prev, appointment])}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'health-education' && (
          <HealthEducationScreen 
            userLanguage={user?.language || 'punjabi'}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
          />
        )}
        
        {currentScreen === 'emergency' && (
          <EmergencyScreen 
            userLanguage={user?.language || 'punjabi'}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
          />
        )}
        
        {currentScreen === 'settings' && (
          <SettingsScreen 
            user={user!}
            onUserUpdate={setUser}
            onBack={() => setCurrentScreen('home')}
            onThemeToggle={setIsDarkMode}
            isDarkMode={isDarkMode}
            isOnline={isOnline}
          />
        )}
        
        {currentScreen === 'chw-dashboard' && (
          <CHWDashboard 
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'medication-reminders' && (
          <MedicationRemindersScreen 
            prescriptions={prescriptions}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'vitals' && (
          <VitalsScreen 
            vitals={vitals}
            onAddVital={(vital) => setVitals(prev => [vital, ...prev])}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'family-profile' && (
          <FamilyProfileScreen 
            user={user!}
            onUserUpdate={setUser}
            onSelectMember={setSelectedFamilyMember}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'symptom-checker' && (
          <SymptomCheckerScreen 
            onComplete={(symptoms, severity, recommendations) => {
              setSymptoms(symptoms);
              setCurrentScreen('doctors');
            }}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'pharmacy' && (
          <PharmacyScreen 
            prescriptions={prescriptions}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'one-click-connect' && (
          <OneClickConnect 
            doctors={mockDoctors}
            connectionQuality={connectionQuality}
            onConnect={(doctor, type) => {
              setSelectedDoctor(doctor);
              setCurrentScreen('consultation');
            }}
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'health-chatbot' && (
          <HealthChatbotScreen 
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language}
          />
        )}
        
        {currentScreen === 'veterinary-diagnosis' && (
          <VeterinaryDiagnosisScreen 
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language || 'punjabi'}
          />
        )}
        
        {currentScreen === 'feedback' && (
          <FeedbackScreen 
            onBack={() => setCurrentScreen('prescriptions')}
            isOnline={isOnline}
            userLanguage={user?.language || 'punjabi'}
            consultationData={selectedDoctor ? {
              doctorId: selectedDoctor.id,
              doctorName: selectedDoctor.name,
              date: new Date().toLocaleDateString(),
              consultationId: 'cons_' + Math.random().toString(36).substr(2, 9)
            } : undefined}
          />
        )}
        
        {currentScreen === 'ehr' && (
          <EHRScreen 
            onBack={() => setCurrentScreen('home')}
            isOnline={isOnline}
            userLanguage={user?.language || 'punjabi'}
            userId={user?.id || ''}
          />
        )}
      </Suspense>
    </div>
  );
}

export default App;