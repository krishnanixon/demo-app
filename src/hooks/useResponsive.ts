import { useEffect, useState } from 'react';
import { Dimensions, ScaledSize } from 'react-native';
import {
  getDeviceType,
  isTablet,
  responsiveSpacing,
  responsiveValue,
  type DeviceType,
} from '../utils/responsive';

/**
 * Responsive layout hook for phone, tablet, and large tablet breakpoints.
 */
export function useResponsive() {
  const [dimensions, setDimensions] = useState<ScaledSize>(
    Dimensions.get('window'),
  );

  useEffect(() => {
    const sub = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });
    return () => sub.remove();
  }, []);

  const width = dimensions.width;
  const height = dimensions.height;
  const deviceType: DeviceType = getDeviceType(width);

  return {
    width,
    height,
    deviceType,
    isPhone: deviceType === 'phone',
    isTablet: isTablet(width),
    isLargeTablet: deviceType === 'largeTablet',
    responsiveValue: <T>(values: { phone: T; tablet?: T; largeTablet?: T }) =>
      responsiveValue(values, width),
    responsiveSpacing: (base: number) => responsiveSpacing(base, width),
  };
}
