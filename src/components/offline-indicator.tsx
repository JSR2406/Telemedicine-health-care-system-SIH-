import React from 'react';
import { Wifi, WifiOff, Signal } from 'lucide-react';

interface ConnectionQuality {
  type: 'excellent' | 'good' | 'poor' | 'offline';
  bandwidth: number;
  latency: number;
}

interface OfflineIndicatorProps {
  isOnline: boolean;
  connectionQuality: ConnectionQuality;
}

export function OfflineIndicator({ isOnline, connectionQuality }: OfflineIndicatorProps) {
  const getConnectionIcon = () => {
    switch (connectionQuality.type) {
      case 'excellent': return <Wifi className="w-4 h-4 text-green-600" />;
      case 'good': return <Wifi className="w-4 h-4 text-blue-600" />;
      case 'poor': return <Signal className="w-4 h-4 text-yellow-600" />;
      case 'offline': return <WifiOff className="w-4 h-4 text-red-600" />;
    }
  };

  const getConnectionText = () => {
    switch (connectionQuality.type) {
      case 'excellent': return 'ਸਿਗਨਲ ਬਹੁਤ ਵਧੀਆ';
      case 'good': return 'ਸਿਗਨਲ ਚੰਗਾ';
      case 'poor': return 'ਸਿਗਨਲ ਕਮਜ਼ੋਰ';
      case 'offline': return 'ਆਫਲਾਈਨ';
    }
  };

  const getBackgroundColor = () => {
    switch (connectionQuality.type) {
      case 'excellent': return 'bg-green-600';
      case 'good': return 'bg-blue-600';
      case 'poor': return 'bg-yellow-600';
      case 'offline': return 'bg-red-600';
    }
  };

  // Only show if connection is not excellent or if offline
  if (isOnline && connectionQuality.type === 'excellent') return null;

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-center py-2 text-white transition-all duration-300 ${getBackgroundColor()}`}>
      <div className="flex items-center gap-2">
        {getConnectionIcon()}
        <span className="text-sm">
          {getConnectionText()}
          {connectionQuality.type !== 'offline' && (
            <span className="ml-2 text-xs opacity-75">
              {Math.round(connectionQuality.bandwidth)}kbps
            </span>
          )}
        </span>
      </div>
    </div>
  );
}