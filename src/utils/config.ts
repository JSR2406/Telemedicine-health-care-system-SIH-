// Environment configuration helper for browser compatibility
export const getEnvVar = (name: string, fallback: string): string => {
  try {
    // Try process.env first (Node.js/Webpack)
    if (typeof process !== 'undefined' && process.env?.[name]) {
      return process.env[name];
    }
    
    // Try import.meta.env (Vite)
    if (typeof import.meta !== 'undefined' && import.meta.env?.[name]) {
      return import.meta.env[name];
    }
    
    // Try window env (runtime config)
    if (typeof window !== 'undefined' && (window as any).env?.[name]) {
      return (window as any).env[name];
    }
    
    return fallback;
  } catch {
    return fallback;
  }
};

// Application configuration
export const config = {
  API_BASE_URL: getEnvVar('REACT_APP_API_BASE_URL', 'https://api.graminswasthya.com/api'),
  WS_URL: getEnvVar('REACT_APP_WEBSOCKET_URL', 'wss://api.graminswasthya.com/ws'),
  WEBRTC_CONFIG: getEnvVar('REACT_APP_WEBRTC_CONFIG', '{"iceServers":[{"urls":"stun:stun.l.google.com:19302"}]}'),
  ENCRYPTION_KEY: getEnvVar('REACT_APP_ENCRYPTION_KEY', 'default_key_for_demo'),
  // Backend availability check endpoint
  HEALTH_CHECK_ENDPOINT: '/health',
  // Connection timeout for health checks
  CONNECTION_TIMEOUT: 5000,
  // WebSocket reconnection settings
  WS_RECONNECT_ATTEMPTS: 5,
  WS_RECONNECT_DELAY: 1000,
};

export default config;