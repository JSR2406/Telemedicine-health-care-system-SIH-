import React, { createContext, useContext, useEffect, useState } from 'react';
import { useBackendConnection, useAuthentication } from '../hooks/useBackendIntegration';
import { User } from '../App';

interface ApiIntegrationContextType {
  isBackendAvailable: boolean | null;
  connectionStatus: 'checking' | 'connected' | 'fallback';
  user: User | null;
  login: (phoneNumber: string, otp: string, language: string) => Promise<any>;
  logout: () => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

const ApiIntegrationContext = createContext<ApiIntegrationContextType | undefined>(undefined);

export function useApiIntegration() {
  const context = useContext(ApiIntegrationContext);
  if (!context) {
    throw new Error('useApiIntegration must be used within ApiIntegrationProvider');
  }
  return context;
}

interface ApiIntegrationProviderProps {
  children: React.ReactNode;
}

export function ApiIntegrationProvider({ children }: ApiIntegrationProviderProps) {
  const { isBackendAvailable, connectionStatus } = useBackendConnection();
  const { user, verifyOTP, logout, isLoading, error, setUser } = useAuthentication();

  const login = async (phoneNumber: string, otp: string, language: string) => {
    return await verifyOTP(phoneNumber, otp, language);
  };

  const contextValue: ApiIntegrationContextType = {
    isBackendAvailable,
    connectionStatus,
    user,
    login,
    logout,
    isLoading,
    error
  };

  return (
    <ApiIntegrationContext.Provider value={contextValue}>
      {children}
    </ApiIntegrationContext.Provider>
  );
}

// Higher-order component for automatic API integration
export function withApiIntegration<P extends object>(
  Component: React.ComponentType<P>
) {
  return function WrappedComponent(props: P) {
    return (
      <ApiIntegrationProvider>
        <Component {...props} />
      </ApiIntegrationProvider>
    );
  };
}

// Hook for components that need to check API availability
export function useApiAvailability() {
  const { isBackendAvailable, connectionStatus } = useBackendConnection();
  
  const canUseFeature = (featureName: string): boolean => {
    // Define which features work offline
    const offlineFeatures = [
      'symptoms',
      'health-education', 
      'medical-history',
      'settings',
      'family-profile'
    ];
    
    if (isBackendAvailable === true) {
      return true; // All features available
    }
    
    if (isBackendAvailable === false) {
      return offlineFeatures.includes(featureName);
    }
    
    return false; // Still checking, be conservative
  };

  const getFeatureMessage = (featureName: string, language: 'punjabi' | 'hindi' | 'english' = 'english') => {
    const messages = {
      punjabi: {
        offline: 'ਇਹ ਸੇਵਾ ਆਫਲਾਈਨ ਉਪਲਬਧ ਨਹੀਂ ਹੈ',
        checking: 'ਸੇਵਾ ਦੀ ਜਾਂਚ ਹੋ ਰਹੀ ਹੈ...',
        available: 'ਸੇਵਾ ਉਪਲਬਧ ਹੈ'
      },
      hindi: {
        offline: 'यह सेवा ऑफ़लाइन उपलब्ध नहीं है',
        checking: 'सेवा की जांच हो रही है...',
        available: 'सेवा उपलब्ध है'
      },
      english: {
        offline: 'This service is not available offline',
        checking: 'Checking service availability...',
        available: 'Service available'
      }
    };

    if (isBackendAvailable === null) {
      return messages[language].checking;
    }
    
    if (canUseFeature(featureName)) {
      return messages[language].available;
    }
    
    return messages[language].offline;
  };

  return {
    isBackendAvailable,
    connectionStatus,
    canUseFeature,
    getFeatureMessage
  };
}