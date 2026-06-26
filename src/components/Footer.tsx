import React from 'react';
import { useResponsive } from '../contexts/ResponsiveContext';
import MobileFooter from './MobileFooter';
import DesktopFooter from './DesktopFooter';

export default function Footer() {
  const { isMobile, isTablet } = useResponsive();
  
  // Show mobile footer for mobile and tablet devices
  // Show desktop footer only for true desktop screens (1024px+)
  const shouldShowMobileFooter = isMobile || isTablet;

  return (
    <>
      {shouldShowMobileFooter ? <MobileFooter /> : <DesktopFooter />}
    </>
  );
}