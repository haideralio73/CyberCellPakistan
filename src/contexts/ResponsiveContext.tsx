import React, { createContext, useContext, ReactNode } from 'react';
import { useDeviceDetection, DeviceInfo } from '../hooks/useDeviceDetection';

interface ResponsiveContextType extends DeviceInfo {
  // Add any additional responsive utilities here
  isLandscape: boolean;
  isPortrait: boolean;
  isTouchDevice: boolean;
}

const ResponsiveContext = createContext<ResponsiveContextType | undefined>(undefined);

interface ResponsiveProviderProps {
  children: ReactNode;
}

export function ResponsiveProvider({ children }: ResponsiveProviderProps) {
  const deviceInfo = useDeviceDetection();
  
  // Detect touch device
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  
  const contextValue: ResponsiveContextType = {
    ...deviceInfo,
    isLandscape: deviceInfo.orientation === 'landscape',
    isPortrait: deviceInfo.orientation === 'portrait',
    isTouchDevice
  };

  return (
    <ResponsiveContext.Provider value={contextValue}>
      {children}
    </ResponsiveContext.Provider>
  );
}

export function useResponsive(): ResponsiveContextType {
  const context = useContext(ResponsiveContext);
  if (context === undefined) {
    throw new Error('useResponsive must be used within a ResponsiveProvider');
  }
  return context;
}

// Convenience hooks that use the context
export function useIsMobile(): boolean {
  return useResponsive().isMobile;
}

export function useIsDesktop(): boolean {
  return useResponsive().isDesktop;
}

export function useIsTablet(): boolean {
  return useResponsive().isTablet;
}

export function useIsSmallMobile(): boolean {
  return useResponsive().isSmallMobile;
}

export function useIsTouchDevice(): boolean {
  return useResponsive().isTouchDevice;
}
