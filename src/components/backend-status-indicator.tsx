import React, { useState, useEffect } from 'react';
import { Badge } from './ui/badge';
import { Wifi, WifiOff, Server, ServerOff } from 'lucide-react';

interface BackendStatusIndicatorProps {
  className?: string;
}

export function BackendStatusIndicator({ className = '' }: BackendStatusIndicatorProps) {
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'fallback'>('checking');
  const [isBackendAvailable, setIsBackendAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    // Simple backend availability check
    const checkBackend = async () => {
      try {
        // Try to load the backend integration
        const backendModule = await import('../hooks/useBackendIntegration');
        if (backendModule && backendModule.useBackendConnection) {
          setConnectionStatus('connected');
          setIsBackendAvailable(true);
        } else {
          setConnectionStatus('fallback');
          setIsBackendAvailable(false);
        }
      } catch (error) {
        console.warn('Backend integration not available, using fallback mode');
        setConnectionStatus('fallback');
        setIsBackendAvailable(false);
      }
    };

    checkBackend();
  }, []);

  const getStatusInfo = () => {
    switch (connectionStatus) {
      case 'checking':
        return {
          icon: Server,
          label: 'Checking backend...',
          variant: 'secondary' as const,
          color: 'text-yellow-600'
        };
      case 'connected':
        return {
          icon: Server,
          label: 'Backend connected',
          variant: 'default' as const,
          color: 'text-green-600'
        };
      case 'fallback':
        return {
          icon: ServerOff,
          label: 'Using offline mode',
          variant: 'outline' as const,
          color: 'text-orange-600'
        };
      default:
        return {
          icon: ServerOff,
          label: 'Backend unavailable',
          variant: 'destructive' as const,
          color: 'text-red-600'
        };
    }
  };

  const { icon: Icon, label, variant, color } = getStatusInfo();

  return (
    <Badge variant={variant} className={`${className} flex items-center gap-1 text-xs`}>
      <Icon className={`h-3 w-3 ${color}`} />
      <span>{label}</span>
    </Badge>
  );
}

// Simple status dot for minimal UI
export function BackendStatusDot({ className = '' }: { className?: string }) {
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'fallback'>('checking');

  useEffect(() => {
    const checkBackend = async () => {
      try {
        await import('../hooks/useBackendIntegration');
        setConnectionStatus('connected');
      } catch (error) {
        setConnectionStatus('fallback');
      }
    };
    checkBackend();
  }, []);

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'checking':
        return 'bg-yellow-500';
      case 'connected':
        return 'bg-green-500';
      case 'fallback':
        return 'bg-orange-500';
      default:
        return 'bg-red-500';
    }
  };

  return (
    <div className={`${className} flex items-center gap-2`}>
      <div className={`w-2 h-2 rounded-full ${getStatusColor()} animate-pulse`} />
      <span className="text-xs text-muted-foreground">
        {connectionStatus === 'connected' ? 'Live' : 
         connectionStatus === 'fallback' ? 'Offline' : 
         connectionStatus === 'checking' ? 'Connecting...' : 'Disconnected'}
      </span>
    </div>
  );
}