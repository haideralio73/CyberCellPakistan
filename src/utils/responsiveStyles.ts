import { DeviceInfo } from '../hooks/useDeviceDetection';

// Responsive CSS class utilities
export const getResponsiveClasses = (deviceInfo: DeviceInfo) => {
  const { isMobile, isTablet, isDesktop, isSmallMobile } = deviceInfo;
  
  return {
    // Layout classes
    container: isSmallMobile ? 'px-2' : isMobile ? 'px-4' : isTablet ? 'px-6' : 'px-8',
    section: isSmallMobile ? 'py-4' : isMobile ? 'py-6' : isTablet ? 'py-8' : 'py-12',
    
    // Typography classes
    heading: isSmallMobile ? 'text-xl' : isMobile ? 'text-2xl' : isTablet ? 'text-3xl' : 'text-4xl',
    subheading: isSmallMobile ? 'text-lg' : isMobile ? 'text-xl' : isTablet ? 'text-2xl' : 'text-3xl',
    body: isSmallMobile ? 'text-sm' : isMobile ? 'text-base' : 'text-lg',
    
    // Spacing classes
    gap: isSmallMobile ? 'gap-2' : isMobile ? 'gap-3' : isTablet ? 'gap-4' : 'gap-6',
    margin: isSmallMobile ? 'm-2' : isMobile ? 'm-3' : isTablet ? 'm-4' : 'm-6',
    padding: isSmallMobile ? 'p-2' : isMobile ? 'p-3' : isTablet ? 'p-4' : 'p-6',
    
    // Grid classes
    gridCols: isSmallMobile ? 'grid-cols-1' : isMobile ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3',
    
    // Button classes
    button: isSmallMobile ? 'px-3 py-2 text-sm' : isMobile ? 'px-4 py-2 text-sm' : isTablet ? 'px-5 py-3 text-base' : 'px-6 py-3 text-base',
    
    // Card classes
    card: isSmallMobile ? 'p-3 rounded-lg' : isMobile ? 'p-4 rounded-lg' : isTablet ? 'p-5 rounded-xl' : 'p-6 rounded-xl',
  };
};

// Responsive breakpoint utilities
export const getBreakpointClasses = (deviceInfo: DeviceInfo) => {
  const { isMobile, isTablet, isDesktop } = deviceInfo;
  
  return {
    // Show/hide based on device type
    mobileOnly: isMobile ? 'block' : 'hidden',
    tabletOnly: isTablet ? 'block' : 'hidden',
    desktopOnly: isDesktop ? 'block' : 'hidden',
    
    // Responsive visibility
    mobileAndTablet: (isMobile || isTablet) ? 'block' : 'hidden',
    tabletAndDesktop: (isTablet || isDesktop) ? 'block' : 'hidden',
    
    // Touch device specific
    touchOnly: deviceInfo.isTouchDevice ? 'block' : 'hidden',
    nonTouchOnly: !deviceInfo.isTouchDevice ? 'block' : 'hidden',
  };
};

// Responsive animation utilities
export const getResponsiveAnimations = (deviceInfo: DeviceInfo) => {
  const { isMobile, isTablet, isDesktop } = deviceInfo;
  
  return {
    // Reduce animations on mobile for better performance
    duration: isMobile ? 0.3 : isTablet ? 0.4 : 0.6,
    delay: isMobile ? 0.05 : isTablet ? 0.1 : 0.15,
    
    // Disable complex animations on small mobile devices
    enableComplexAnimations: !isMobile || !deviceInfo.isSmallMobile,
    
    // Stagger delays for list items
    getStaggerDelay: (index: number) => isMobile ? index * 0.05 : index * 0.1,
  };
};

// Responsive layout utilities
export const getResponsiveLayout = (deviceInfo: DeviceInfo) => {
  const { isMobile, isTablet, isDesktop } = deviceInfo;
  
  return {
    // Max widths
    maxWidth: isSmallMobile ? 'max-w-xs' : isMobile ? 'max-w-sm' : isTablet ? 'max-w-md' : 'max-w-4xl',
    
    // Margins
    margin: isSmallMobile ? 'mx-2' : isMobile ? 'mx-4' : isTablet ? 'mx-6' : 'mx-auto',
    
    // Flex direction
    flexDirection: isMobile ? 'flex-col' : 'flex-row',
    
    // Text alignment
    textAlign: isMobile ? 'text-center' : 'text-left',
  };
};
