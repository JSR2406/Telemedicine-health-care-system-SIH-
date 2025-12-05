// Safe import utilities to handle missing modules gracefully

export const safeImport = async (modulePath, fallback) => {
  try {
    const module = await import(modulePath);
    return module.default || module;
  } catch (error) {
    console.warn(`Failed to import ${modulePath}, using fallback:`, error);
    return fallback;
  }
};

export const safeRequire = (modulePath, fallback) => {
  try {
    return require(modulePath);
  } catch (error) {
    console.warn(`Failed to require ${modulePath}, using fallback:`, error);
    return fallback;
  }
};

// Mock backend integration hooks for fallback
export const mockBackendHooks = {
  useBackendConnection() {
    return {
      isBackendAvailable: false,
      connectionStatus: 'fallback'
    };
  },
  
  useAuthentication() {
    return {
      sendOTP: async () => ({ success: true, message: 'OTP sent (mock)' }),
      verifyOTP: async (phone, otp, lang) => ({
        success: true,
        user: {
          id: 'mock_user_' + Math.random().toString(36).substr(2, 9),
          name: 'Mock User',
          phone,
          language: lang,
          familyMembers: []
        },
        access_token: 'mock_token',
        refresh_token: 'mock_refresh',
        is_new_user: false
      }),
      isLoading: false,
      error: null,
      logout: async () => {},
      setUser: () => {}
    };
  },
  
  useDoctors() {
    return {
      doctors: [],
      isLoading: false,
      error: null,
      searchDoctors: async () => [],
      getDoctorAvailability: async () => ({
        available: true,
        next_slot: new Date().toISOString(),
        consultation_types: ['video', 'audio', 'text']
      })
    };
  },
  
  useWebSocket() {
    return {
      connectionStatus: 'disconnected',
      lastMessage: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      sendMessage: () => {}
    };
  },
  
  useAppointments() {
    return {
      appointments: [],
      isLoading: false,
      error: null,
      getAppointments: async () => [],
      createAppointment: async () => ({
        id: 'mock_apt',
        doctorId: 'mock_doc',
        doctorName: 'Mock Doctor',
        date: new Date().toDateString(), 
        time: new Date().toTimeString(),
        type: 'video',
        status: 'scheduled'
      }),
      oneClickConnect: async () => ({
        doctor: {
          id: 'mock_doc',
          name: 'Emergency Doctor',
          specialty: 'General',
          experience: '10 years',
          rating: 4.8,
          available: true,
          languages: ['English'],
          image: ''
        },
        consultation_id: 'mock_consultation',
        estimated_wait_time: 2
      }),
      setAppointments: () => {}
    };
  },
  
  usePrescriptions() {
    return {
      prescriptions: [],
      isLoading: false,
      error: null,
      getPrescriptions: async () => [],
      setPrescriptions: () => {}
    };
  },
  
  useHealthRecords() {
    return {
      records: [],
      isLoading: false,
      error: null,
      getRecords: async () => [],
      uploadRecord: async () => ({ record_id: 'mock_record', ocr_text: 'Mock OCR' }),
      setRecords: () => {}
    };
  }
};

export default mockBackendHooks;