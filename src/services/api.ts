// API Service Layer for Gramin Swasthya Connect Backend Integration
import { User, Doctor, Appointment, Prescription, MedicalRecord, Vital, FamilyMember } from '../App';

// API Configuration
import { config } from '../utils/config';

const API_BASE_URL = config.API_BASE_URL;
const WS_URL = config.WS_URL;

// Auth Token Management
class AuthManager {
  private static token: string | null = null;
  private static refreshToken: string | null = null;

  static setTokens(accessToken: string, refresh: string) {
    this.token = accessToken;
    this.refreshToken = refresh;
    localStorage.setItem('auth_token', accessToken);
    localStorage.setItem('refresh_token', refresh);
  }

  static getToken(): string | null {
    if (!this.token) {
      this.token = localStorage.getItem('auth_token');
    }
    return this.token;
  }

  static clearTokens() {
    this.token = null;
    this.refreshToken = null;
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
  }

  static async refreshAccessToken(): Promise<boolean> {
    try {
      const refresh = this.refreshToken || localStorage.getItem('refresh_token');
      if (!refresh) return false;

      const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: refresh })
      });

      if (response.ok) {
        const data = await response.json();
        this.setTokens(data.access_token, data.refresh_token);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }
}

// API Client with automatic retry and fallback
class ApiClient {
  private static async makeRequest(
    endpoint: string, 
    options: RequestInit = {}, 
    requiresAuth = true,
    language: string = 'english'
  ): Promise<any> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept-Language': language,
      ...options.headers,
    };

    if (requiresAuth) {
      const token = AuthManager.getToken();
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers,
      });

      // Handle token refresh
      if (response.status === 401 && requiresAuth) {
        const refreshed = await AuthManager.refreshAccessToken();
        if (refreshed) {
          headers['Authorization'] = `Bearer ${AuthManager.getToken()}`;
          return fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });
        }
      }

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.warn(`API call failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Authentication APIs
  static async sendOTP(phoneNumber: string, language: string = 'english'): Promise<{ success: boolean; message: string }> {
    return this.makeRequest('/auth/send-otp', {
      method: 'POST',
      body: JSON.stringify({ phone_number: phoneNumber, preferred_language: language })
    }, false, language);
  }

  static async verifyOTP(phoneNumber: string, otp: string, language: string = 'english'): Promise<{ 
    success: boolean; 
    user: User; 
    access_token: string; 
    refresh_token: string;
    is_new_user: boolean;
  }> {
    const response = await this.makeRequest('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ phone_number: phoneNumber, otp_code: otp })
    }, false, language);
    
    if (response.success && response.access_token) {
      AuthManager.setTokens(response.access_token, response.refresh_token);
    }
    
    return response;
  }

  static async registerUser(userData: {
    first_name: string;
    first_name_punjabi?: string;
    village: string;
    tehsil: string;
    district: string;
    emergency_contact_phone: string;
    has_smartphone: boolean;
    connection_quality: string;
    ayushman_bharat_id?: string;
    preferred_language: string;
  }, language: string = 'english'): Promise<{ success: boolean; user: User }> {
    return this.makeRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    }, true, language);
  }

  // User Profile APIs
  static async getUserProfile(language: string = 'english'): Promise<User> {
    return this.makeRequest('/users/profile', { method: 'GET' }, true, language);
  }

  static async updateUserProfile(userData: Partial<User>, language: string = 'english'): Promise<User> {
    return this.makeRequest('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(userData)
    }, true, language);
  }

  static async getFamilyMembers(language: string = 'english'): Promise<FamilyMember[]> {
    return this.makeRequest('/users/family-members', { method: 'GET' }, true, language);
  }

  static async linkFamilyMember(memberData: {
    name: string;
    relationship: string;
    age: number;
    gender: string;
    phone_number?: string;
  }, language: string = 'english'): Promise<FamilyMember> {
    return this.makeRequest('/users/link-family-member', {
      method: 'POST',
      body: JSON.stringify(memberData)
    }, true, language);
  }

  // Doctor APIs
  static async searchDoctors(filters: {
    specialization?: string;
    language?: string;
    serves_rural_areas?: boolean;
    accepts_ayushman?: boolean;
    location?: string;
    consultation_type?: string;
  }, userLanguage: string = 'english'): Promise<Doctor[]> {
    const queryParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return this.makeRequest(`/doctors/search?${queryParams.toString()}`, { method: 'GET' }, true, userLanguage);
  }

  static async getDoctorAvailability(doctorId: string, language: string = 'english'): Promise<{
    available: boolean;
    next_slot?: string;
    consultation_types: string[];
  }> {
    return this.makeRequest(`/doctors/${doctorId}/availability`, { method: 'GET' }, true, language);
  }

  // Appointment APIs
  static async getAppointments(filters: {
    status?: string;
    date?: string;
    doctor_id?: string;
    type?: string;
  }, language: string = 'english'): Promise<Appointment[]> {
    const queryParams = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, value.toString());
      }
    });

    return this.makeRequest(`/appointments?${queryParams.toString()}`, { method: 'GET' }, true, language);
  }

  static async createAppointment(appointmentData: {
    doctor_id: string;
    appointment_date: string;
    consultation_type: 'video' | 'audio' | 'text';
    patient_id?: string;
    symptoms: string;
    symptoms_punjabi?: string;
    is_emergency: boolean;
    family_member_id?: string;
  }, language: string = 'english'): Promise<Appointment> {
    return this.makeRequest('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData)
    }, true, language);
  }

  static async oneClickDoctorConnect(language: string = 'english'): Promise<{
    doctor: Doctor;
    consultation_id: string;
    estimated_wait_time: number;
  }> {
    return this.makeRequest('/appointments/emergency-connect', {
      method: 'POST',
      body: JSON.stringify({ is_emergency: true })
    }, true, language);
  }

  // Consultation APIs
  static async startVideoConsultation(consultationId: string, language: string = 'english'): Promise<{
    webrtc_config: any;
    signaling_url: string;
    room_id: string;
  }> {
    return this.makeRequest(`/consultations/${consultationId}/start-video`, {
      method: 'POST'
    }, true, language);
  }

  static async startAudioConsultation(consultationId: string, language: string = 'english'): Promise<{
    audio_config: any;
    room_id: string;
  }> {
    return this.makeRequest(`/consultations/${consultationId}/start-audio`, {
      method: 'POST'
    }, true, language);
  }

  static async sendConsultationMessage(consultationId: string, message: {
    text?: string;
    voice_note?: File;
    image?: File;
    auto_translate?: boolean;
  }, language: string = 'english'): Promise<{ message_id: string; translated_text?: string }> {
    const formData = new FormData();
    
    if (message.text) formData.append('text', message.text);
    if (message.voice_note) formData.append('voice_note', message.voice_note);
    if (message.image) formData.append('image', message.image);
    if (message.auto_translate) formData.append('auto_translate', 'true');

    return fetch(`${API_BASE_URL}/consultations/${consultationId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${AuthManager.getToken()}`,
        'Accept-Language': language
      },
      body: formData
    }).then(res => res.json());
  }

  static async endConsultation(consultationId: string, language: string = 'english'): Promise<{
    prescription?: Prescription;
    follow_up_required: boolean;
    next_appointment_suggestion?: string;
  }> {
    return this.makeRequest(`/consultations/${consultationId}/end`, {
      method: 'POST'
    }, true, language);
  }

  // Health Records APIs
  static async getHealthRecords(includeFamily = true, language: string = 'english'): Promise<MedicalRecord[]> {
    return this.makeRequest(`/health-records?includes_family=${includeFamily}`, {
      method: 'GET'
    }, true, language);
  }

  static async uploadHealthRecord(file: File, metadata: {
    type: string;
    description?: string;
    date?: string;
    patient_id?: string;
  }, language: string = 'english'): Promise<{ record_id: string; ocr_text?: string }> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('metadata', JSON.stringify(metadata));

    return fetch(`${API_BASE_URL}/health-records/upload`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${AuthManager.getToken()}`,
        'Accept-Language': language
      },
      body: formData
    }).then(res => res.json());
  }

  static async getPrescriptions(language: string = 'english'): Promise<Prescription[]> {
    return this.makeRequest('/health-records/prescriptions', { method: 'GET' }, true, language);
  }

  // Emergency Services APIs
  static async requestAmbulance(location: {
    latitude: number;
    longitude: number;
    address: string;
  }, emergency_type: string, language: string = 'english'): Promise<{
    ambulance_id: string;
    estimated_arrival: number;
    driver_contact: string;
  }> {
    return this.makeRequest('/emergency/ambulance', {
      method: 'POST',
      body: JSON.stringify({ ...location, emergency_type })
    }, true, language);
  }

  static async getEmergencyContacts(language: string = 'english'): Promise<{
    ambulance: string;
    police: string;
    fire_service: string;
    nearby_hospitals: Array<{
      name: string;
      phone: string;
      distance: number;
    }>;
  }> {
    return this.makeRequest('/emergency/contacts', { method: 'GET' }, true, language);
  }

  // ASHA Worker APIs
  static async findNearbyASHAWorkers(location: {
    latitude: number;
    longitude: number;
  }, language: string = 'english'): Promise<Array<{
    id: string;
    name: string;
    phone: string;
    distance: number;
    specializations: string[];
    availability: boolean;
  }>> {
    return this.makeRequest(`/asha-workers/nearby?lat=${location.latitude}&lng=${location.longitude}`, {
      method: 'GET'
    }, true, language);
  }

  static async requestASHAVisit(ashaWorkerId: string, visitType: string, preferred_time: string, language: string = 'english'): Promise<{
    visit_id: string;
    scheduled_time: string;
    asha_contact: string;
  }> {
    return this.makeRequest('/asha-workers/request-visit', {
      method: 'POST',
      body: JSON.stringify({
        asha_worker_id: ashaWorkerId,
        visit_type: visitType,
        preferred_time
      })
    }, true, language);
  }

  // Government Schemes APIs
  static async getGovernmentSchemes(language: string = 'english'): Promise<Array<{
    id: string;
    name: string;
    description: string;
    eligibility_criteria: string[];
    benefits: string[];
    how_to_apply: string;
  }>> {
    return this.makeRequest('/government/schemes', { method: 'GET' }, true, language);
  }

  static async checkSchemeEligibility(userData: {
    income: number;
    family_size: number;
    location: string;
    age: number;
    existing_insurance: boolean;
  }, language: string = 'english'): Promise<{
    eligible_schemes: string[];
    application_assistance_available: boolean;
    required_documents: string[];
  }> {
    return this.makeRequest('/government/check-eligibility', {
      method: 'POST',
      body: JSON.stringify(userData)
    }, true, language);
  }

  // Pharmacy APIs
  static async searchNearbyPharmacies(location: {
    latitude: number;
    longitude: number;
  }, medicines?: string[], language: string = 'english'): Promise<Array<{
    id: string;
    name: string;
    address: string;
    phone: string;
    distance: number;
    medicines_available: Array<{
      name: string;
      available: boolean;
      price: number;
      government_rate?: number;
    }>;
  }>> {
    const params = new URLSearchParams({
      lat: location.latitude.toString(),
      lng: location.longitude.toString()
    });
    
    if (medicines?.length) {
      params.append('medicines', medicines.join(','));
    }

    return this.makeRequest(`/pharmacy/nearby?${params.toString()}`, {
      method: 'GET'
    }, true, language);
  }

  static async orderMedicines(orderData: {
    pharmacy_id: string;
    medicines: Array<{
      name: string;
      quantity: number;
    }>;
    delivery_address: string;
    prescription_id?: string;
    payment_method: string;
  }, language: string = 'english'): Promise<{
    order_id: string;
    estimated_delivery: string;
    total_amount: number;
    payment_link?: string;
  }> {
    return this.makeRequest('/pharmacy/order', {
      method: 'POST',
      body: JSON.stringify(orderData)
    }, true, language);
  }

  // Veterinary APIs
  static async livestockConsultation(consultationData: {
    animal_type: string;
    symptoms: string;
    images?: File[];
    owner_location: string;
  }, language: string = 'english'): Promise<{
    consultation_id: string;
    preliminary_diagnosis: string[];
    recommended_actions: string[];
    veterinarian_contact: string;
    emergency_required: boolean;
  }> {
    const formData = new FormData();
    formData.append('animal_type', consultationData.animal_type);
    formData.append('symptoms', consultationData.symptoms);
    formData.append('owner_location', consultationData.owner_location);
    
    consultationData.images?.forEach((image, index) => {
      formData.append(`image_${index}`, image);
    });

    return fetch(`${API_BASE_URL}/veterinary/consultation`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${AuthManager.getToken()}`,
        'Accept-Language': language
      },
      body: formData
    }).then(res => res.json());
  }

  // Logout
  static async logout(language: string = 'english'): Promise<void> {
    try {
      await this.makeRequest('/auth/logout', { method: 'POST' }, true, language);
    } finally {
      AuthManager.clearTokens();
    }
  }
}

// WebSocket Connection Manager
export class WebSocketManager {
  private static ws: WebSocket | null = null;
  private static reconnectAttempts = 0;
  private static maxReconnectAttempts = config.WS_RECONNECT_ATTEMPTS;
  private static reconnectDelay = config.WS_RECONNECT_DELAY;
  private static eventListeners: Map<string, Function[]> = new Map();

  static connect(userId: string) {
    if (this.ws?.readyState === WebSocket.OPEN) return;

    try {
      // Check if WebSocket is available
      if (typeof WebSocket === 'undefined') {
        console.warn('WebSocket not supported in this environment');
        return;
      }
      
      this.ws = new WebSocket(`${WS_URL}?user_id=${userId}&token=${AuthManager.getToken()}`);
      
      this.ws.onopen = () => {
        console.log('WebSocket connected');
        this.reconnectAttempts = 0;
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this.handleMessage(data.type, data.payload);
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      this.ws.onclose = () => {
        console.log('WebSocket disconnected');
        this.attemptReconnect(userId);
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };
    } catch (error) {
      console.error('Failed to connect WebSocket:', error);
    }
  }

  private static attemptReconnect(userId: string) {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);
      
      setTimeout(() => {
        console.log(`Attempting WebSocket reconnection ${this.reconnectAttempts}/${this.maxReconnectAttempts}`);
        this.connect(userId);
      }, delay);
    }
  }

  private static handleMessage(type: string, payload: any) {
    const listeners = this.eventListeners.get(type) || [];
    listeners.forEach(listener => listener(payload));
  }

  static addEventListener(eventType: string, callback: Function) {
    if (!this.eventListeners.has(eventType)) {
      this.eventListeners.set(eventType, []);
    }
    this.eventListeners.get(eventType)!.push(callback);
  }

  static removeEventListener(eventType: string, callback: Function) {
    const listeners = this.eventListeners.get(eventType);
    if (listeners) {
      const index = listeners.indexOf(callback);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }

  static disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.eventListeners.clear();
  }

  static send(type: string, payload: any) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type, payload }));
    }
  }
}

export default ApiClient;