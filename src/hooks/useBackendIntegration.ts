// Custom hooks for backend integration with fallback to mock data
import { useState, useEffect, useCallback } from 'react';
import ApiClient, { WebSocketManager } from '../services/api';
import { User, Doctor, Appointment, Prescription, MedicalRecord, Vital, FamilyMember } from '../App';

// Hook for managing backend connection state
export function useBackendConnection() {
  const [isBackendAvailable, setIsBackendAvailable] = useState<boolean | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'fallback'>('checking');

  useEffect(() => {
    const checkBackendConnection = async () => {
      try {
        // Import config dynamically to avoid circular dependency
        const { config } = await import('../utils/config');
        
        // Simple health check to backend
        const response = await fetch(`${config.API_BASE_URL}${config.HEALTH_CHECK_ENDPOINT}`, {
          method: 'GET',
          timeout: config.CONNECTION_TIMEOUT
        } as any);
        
        if (response.ok) {
          setIsBackendAvailable(true);
          setConnectionStatus('connected');
        } else {
          throw new Error('Backend not responding');
        }
      } catch (error) {
        console.warn('Backend not available, using mock data:', error);
        setIsBackendAvailable(false);
        setConnectionStatus('fallback');
      }
    };

    checkBackendConnection();
  }, []);

  return { isBackendAvailable, connectionStatus };
}

// Authentication hook with backend integration
export function useAuthentication() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { isBackendAvailable } = useBackendConnection();

  const sendOTP = useCallback(async (phoneNumber: string, language: string = 'english') => {
    setIsLoading(true);
    setError(null);

    try {
      if (isBackendAvailable) {
        const result = await ApiClient.sendOTP(phoneNumber, language);
        return result;
      } else {
        // Mock implementation
        await new Promise(resolve => setTimeout(resolve, 1000));
        return { success: true, message: 'OTP sent successfully (mock)' };
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to send OTP';
      setError(errorMessage);
      
      // Fallback to mock
      console.warn('OTP send failed, using mock:', error);
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true, message: 'OTP sent successfully (fallback)' };
    } finally {
      setIsLoading(false);
    }
  }, [isBackendAvailable]);

  const verifyOTP = useCallback(async (phoneNumber: string, otp: string, language: string = 'english') => {
    setIsLoading(true);
    setError(null);

    try {
      if (isBackendAvailable) {
        const result = await ApiClient.verifyOTP(phoneNumber, otp, language);
        if (result.success) {
          setUser(result.user);
          WebSocketManager.connect(result.user.id);
        }
        return result;
      } else {
        // Mock implementation
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockUser: User = {
          id: 'mock_user_' + Math.random().toString(36).substr(2, 9),
          name: 'Test User',
          phone: phoneNumber,
          language: language as 'punjabi' | 'hindi' | 'english',
          familyMembers: []
        };
        setUser(mockUser);
        return { 
          success: true, 
          user: mockUser, 
          access_token: 'mock_token', 
          refresh_token: 'mock_refresh',
          is_new_user: false 
        };
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to verify OTP';
      setError(errorMessage);
      
      // Fallback to mock
      console.warn('OTP verification failed, using mock:', error);
      const mockUser: User = {
        id: 'fallback_user_' + Math.random().toString(36).substr(2, 9),
        name: 'Fallback User',
        phone: phoneNumber,
        language: language as 'punjabi' | 'hindi' | 'english',
        familyMembers: []
      };
      setUser(mockUser);
      return { 
        success: true, 
        user: mockUser, 
        access_token: 'fallback_token', 
        refresh_token: 'fallback_refresh',
        is_new_user: false 
      };
    } finally {
      setIsLoading(false);
    }
  }, [isBackendAvailable]);

  const logout = useCallback(async (language: string = 'english') => {
    try {
      if (isBackendAvailable) {
        await ApiClient.logout(language);
      }
      WebSocketManager.disconnect();
      setUser(null);
    } catch (error) {
      console.warn('Logout failed, clearing local state:', error);
      setUser(null);
    }
  }, [isBackendAvailable]);

  return {
    user,
    isLoading,
    error,
    sendOTP,
    verifyOTP,
    logout,
    setUser
  };
}

// Doctors hook with backend integration
export function useDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { isBackendAvailable } = useBackendConnection();

  // Mock doctors for fallback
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

  const searchDoctors = useCallback(async (filters: {
    specialization?: string;
    language?: string;
    serves_rural_areas?: boolean;
    accepts_ayushman?: boolean;
    location?: string;
    consultation_type?: string;
  } = {}, userLanguage: string = 'english') => {
    setIsLoading(true);
    setError(null);

    try {
      if (isBackendAvailable) {
        const result = await ApiClient.searchDoctors(filters, userLanguage);
        setDoctors(result);
        return result;
      } else {
        // Mock implementation with filters
        await new Promise(resolve => setTimeout(resolve, 500));
        let filteredDoctors = mockDoctors;
        
        if (filters.specialization) {
          filteredDoctors = filteredDoctors.filter(doc => 
            doc.specialty.toLowerCase().includes(filters.specialization!.toLowerCase())
          );
        }
        
        if (filters.language) {
          filteredDoctors = filteredDoctors.filter(doc => 
            doc.languages.some(lang => lang.toLowerCase().includes(filters.language!.toLowerCase()))
          );
        }
        
        setDoctors(filteredDoctors);
        return filteredDoctors;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to search doctors';
      setError(errorMessage);
      
      // Fallback to mock data
      console.warn('Doctor search failed, using mock data:', error);
      setDoctors(mockDoctors);
      return mockDoctors;
    } finally {
      setIsLoading(false);
    }
  }, [isBackendAvailable]);

  const getDoctorAvailability = useCallback(async (doctorId: string, language: string = 'english') => {
    try {
      if (isBackendAvailable) {
        return await ApiClient.getDoctorAvailability(doctorId, language);
      } else {
        // Mock availability
        await new Promise(resolve => setTimeout(resolve, 300));
        return {
          available: Math.random() > 0.3,
          next_slot: new Date(Date.now() + Math.random() * 3600000).toISOString(),
          consultation_types: ['video', 'audio', 'text']
        };
      }
    } catch (error) {
      console.warn('Failed to get doctor availability, using mock:', error);
      return {
        available: true,
        next_slot: new Date(Date.now() + 1800000).toISOString(),
        consultation_types: ['video', 'audio', 'text']
      };
    }
  }, [isBackendAvailable]);

  // Initialize with mock data if backend not available
  useEffect(() => {
    if (isBackendAvailable === false) {
      setDoctors(mockDoctors);
    }
  }, [isBackendAvailable]);

  return {
    doctors,
    isLoading,
    error,
    searchDoctors,
    getDoctorAvailability
  };
}

// Appointments hook with backend integration
export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { isBackendAvailable } = useBackendConnection();

  const getAppointments = useCallback(async (filters: {
    status?: string;
    date?: string;
    doctor_id?: string;
    type?: string;
  } = {}, language: string = 'english') => {
    setIsLoading(true);
    setError(null);

    try {
      if (isBackendAvailable) {
        const result = await ApiClient.getAppointments(filters, language);
        setAppointments(result);
        return result;
      } else {
        // Mock appointments
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockAppointments: Appointment[] = [];
        setAppointments(mockAppointments);
        return mockAppointments;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch appointments';
      setError(errorMessage);
      
      // Fallback
      console.warn('Appointments fetch failed, using mock:', error);
      setAppointments([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [isBackendAvailable]);

  const createAppointment = useCallback(async (appointmentData: {
    doctor_id: string;
    appointment_date: string;
    consultation_type: 'video' | 'audio' | 'text';
    patient_id?: string;
    symptoms: string;
    symptoms_punjabi?: string;
    is_emergency: boolean;
    family_member_id?: string;
  }, language: string = 'english') => {
    setIsLoading(true);
    setError(null);

    try {
      if (isBackendAvailable) {
        const result = await ApiClient.createAppointment(appointmentData, language);
        setAppointments(prev => [result, ...prev]);
        return result;
      } else {
        // Mock appointment creation
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockAppointment: Appointment = {
          id: 'apt_' + Math.random().toString(36).substr(2, 9),
          doctorId: appointmentData.doctor_id,
          doctorName: 'Dr. Mock',
          date: appointmentData.appointment_date.split('T')[0],
          time: new Date(appointmentData.appointment_date).toLocaleTimeString(),
          type: appointmentData.consultation_type,
          status: 'scheduled',
          symptoms: appointmentData.symptoms
        };
        setAppointments(prev => [mockAppointment, ...prev]);
        return mockAppointment;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create appointment';
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [isBackendAvailable]);

  const oneClickConnect = useCallback(async (language: string = 'english') => {
    setIsLoading(true);
    setError(null);

    try {
      if (isBackendAvailable) {
        return await ApiClient.oneClickDoctorConnect(language);
      } else {
        // Mock one-click connect
        await new Promise(resolve => setTimeout(resolve, 2000));
        return {
          doctor: {
            id: 'emergency_doc',
            name: 'Dr. Emergency Singh',
            specialty: 'General Medicine',
            experience: '10 years',
            rating: 4.8,
            available: true,
            languages: ['Punjabi', 'Hindi', 'English'],
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face'
          },
          consultation_id: 'cons_emergency_' + Math.random().toString(36).substr(2, 9),
          estimated_wait_time: 2
        };
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to connect with doctor';
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [isBackendAvailable]);

  return {
    appointments,
    isLoading,
    error,
    getAppointments,
    createAppointment,
    oneClickConnect,
    setAppointments
  };
}

// Prescriptions hook with backend integration
export function usePrescriptions() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { isBackendAvailable } = useBackendConnection();

  const getPrescriptions = useCallback(async (language: string = 'english') => {
    setIsLoading(true);
    setError(null);

    try {
      if (isBackendAvailable) {
        const result = await ApiClient.getPrescriptions(language);
        setPrescriptions(result);
        return result;
      } else {
        // Mock prescriptions
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockPrescriptions: Prescription[] = [];
        setPrescriptions(mockPrescriptions);
        return mockPrescriptions;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch prescriptions';
      setError(errorMessage);
      
      console.warn('Prescriptions fetch failed, using mock:', error);
      setPrescriptions([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [isBackendAvailable]);

  return {
    prescriptions,
    isLoading,
    error,
    getPrescriptions,
    setPrescriptions
  };
}

// WebSocket hook for real-time features
export function useWebSocket(userId?: string) {
  const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const [lastMessage, setLastMessage] = useState<any>(null);
  const { isBackendAvailable } = useBackendConnection();

  useEffect(() => {
    if (isBackendAvailable && userId) {
      setConnectionStatus('connecting');
      WebSocketManager.connect(userId);
      
      // Listen for connection status changes
      const handleConnectionStatus = () => setConnectionStatus('connected');
      WebSocketManager.addEventListener('connected', handleConnectionStatus);
      
      return () => {
        WebSocketManager.removeEventListener('connected', handleConnectionStatus);
      };
    }
  }, [isBackendAvailable, userId]);

  const addEventListener = useCallback((eventType: string, callback: Function) => {
    if (isBackendAvailable) {
      WebSocketManager.addEventListener(eventType, callback);
    }
  }, [isBackendAvailable]);

  const removeEventListener = useCallback((eventType: string, callback: Function) => {
    if (isBackendAvailable) {
      WebSocketManager.removeEventListener(eventType, callback);
    }
  }, [isBackendAvailable]);

  const sendMessage = useCallback((type: string, payload: any) => {
    if (isBackendAvailable) {
      WebSocketManager.send(type, payload);
    }
  }, [isBackendAvailable]);

  return {
    connectionStatus,
    lastMessage,
    addEventListener,
    removeEventListener,
    sendMessage
  };
}

// Health Records hook
export function useHealthRecords() {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { isBackendAvailable } = useBackendConnection();

  const getRecords = useCallback(async (includeFamily = true, language: string = 'english') => {
    setIsLoading(true);
    setError(null);

    try {
      if (isBackendAvailable) {
        const result = await ApiClient.getHealthRecords(includeFamily, language);
        setRecords(result);
        return result;
      } else {
        // Mock records
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockRecords: MedicalRecord[] = [];
        setRecords(mockRecords);
        return mockRecords;
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch health records';
      setError(errorMessage);
      
      console.warn('Health records fetch failed, using mock:', error);
      setRecords([]);
      return [];
    } finally {
      setIsLoading(false);
    }
  }, [isBackendAvailable]);

  const uploadRecord = useCallback(async (file: File, metadata: {
    type: string;
    description?: string;
    date?: string;
    patient_id?: string;
  }, language: string = 'english') => {
    setIsLoading(true);
    setError(null);

    try {
      if (isBackendAvailable) {
        return await ApiClient.uploadHealthRecord(file, metadata, language);
      } else {
        // Mock upload
        await new Promise(resolve => setTimeout(resolve, 2000));
        return { 
          record_id: 'mock_record_' + Math.random().toString(36).substr(2, 9),
          ocr_text: 'Mock OCR text extracted from document'
        };
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to upload record';
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [isBackendAvailable]);

  return {
    records,
    isLoading,
    error,
    getRecords,
    uploadRecord,
    setRecords
  };
}