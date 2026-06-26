import { useState, useEffect } from 'react';

export interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isSmallMobile: boolean;
  isLargeMobile: boolean;
  screenWidth: number;
  screenHeight: number;
  orientation: 'portrait' | 'landscape';
}

export function useDeviceDetection(): DeviceInfo {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    isSmallMobile: false,
    isLargeMobile: false,
    screenWidth: 0,
    screenHeight: 0,
    orientation: 'portrait'
  });

  useEffect(() => {
    const updateDeviceInfo = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // More precise breakpoints
      const isSmallMobile = width < 480;  // iPhone SE, small Android
      const isLargeMobile = width >= 480 && width < 768;  // Regular phones
      const isTablet = width >= 768 && width < 1024;  // Tablets
      const isDesktop = width >= 1024;  // Desktop and large screens
      
      // Mobile includes both small and large mobile
      const isMobile = isSmallMobile || isLargeMobile;
      
      // Determine orientation
      const orientation = width > height ? 'landscape' : 'portrait';

      setDeviceInfo({
        isMobile,
        isTablet,
        isDesktop,
        isSmallMobile,
        isLargeMobile,
        screenWidth: width,
        screenHeight: height,
        orientation
      });
    };

    // Initial detection
    updateDeviceInfo();

    // Add event listeners
    window.addEventListener('resize', updateDeviceInfo);
    window.addEventListener('orientationchange', updateDeviceInfo);

    // Cleanup
    return () => {
      window.removeEventListener('resize', updateDeviceInfo);
      window.removeEventListener('orientationchange', updateDeviceInfo);
    };
  }, []);

  return deviceInfo;
}

// Convenience hooks for specific device types
export function useIsMobile(): boolean {
  const { isMobile } = useDeviceDetection();
  return isMobile;
}

export function useIsDesktop(): boolean {
  const { isDesktop } = useDeviceDetection();
  return isDesktop;
}

export function useIsTablet(): boolean {
  const { isTablet } = useDeviceDetection();
  return isTablet;
}

export function useIsSmallMobile(): boolean {
  const { isSmallMobile } = useDeviceDetection();
  return isSmallMobile;
}
