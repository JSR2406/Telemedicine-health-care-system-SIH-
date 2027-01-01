// Historical screen data types retained for reference only.
// The previous clinical/remote workflow is not mounted or re-exported.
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


export { default } from "./ReviewerApp";
