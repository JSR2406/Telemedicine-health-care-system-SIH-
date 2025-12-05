import React, { Component, ReactNode } from 'react';

interface SafeComponentWrapperProps {
  children: ReactNode;
  fallback?: ReactNode;
  componentName?: string;
}

interface SafeComponentWrapperState {
  hasError: boolean;
  error?: Error;
}

export class SafeComponentWrapper extends Component<SafeComponentWrapperProps, SafeComponentWrapperState> {
  constructor(props: SafeComponentWrapperProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): SafeComponentWrapperState {
    return {
      hasError: true,
      error
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.warn(`Component ${this.props.componentName || 'Unknown'} failed to render:`, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            {this.props.componentName ? `${this.props.componentName} is temporarily unavailable` : 'Component temporarily unavailable'}
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}

// Higher-order component for safer enhanced components
export function withSafeWrapper<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  componentName: string,
  fallback?: ReactNode
) {
  return function SafeWrappedComponent(props: P) {
    return (
      <SafeComponentWrapper componentName={componentName} fallback={fallback}>
        <WrappedComponent {...props} />
      </SafeComponentWrapper>
    );
  };
}