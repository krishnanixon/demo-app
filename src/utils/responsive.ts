import { Dimensions, ScaledSize } from 'react-native';
import { BREAKPOINTS } from '../constants';

export type DeviceType = 'phone' | 'tablet' | 'largeTablet';

export function getWindowDimensions(): ScaledSize {
  return Dimensions.get('window');
}

export function getDeviceType(width = getWindowDimensions().width): DeviceType {
  if (width >= BREAKPOINTS.largeTablet) {
    return 'largeTablet';
  }
  if (width >= BREAKPOINTS.tablet) {
    return 'tablet';
  }
  return 'phone';
}

export function isTablet(width = getWindowDimensions().width): boolean {
  return width >= BREAKPOINTS.tablet;
}

/** Scale a value based on device type. */
export function responsiveValue<T>(
  values: { phone: T; tablet?: T; largeTablet?: T },
  width = getWindowDimensions().width,
): T {
  const device = getDeviceType(width);
  if (device === 'largeTablet' && values.largeTablet !== undefined) {
    return values.largeTablet;
  }
  if (device === 'tablet' && values.tablet !== undefined) {
    return values.tablet;
  }
  return values.phone;
}

/** Scale spacing responsively. */
export function responsiveSpacing(
  base: number,
  width = getWindowDimensions().width,
): number {
  const device = getDeviceType(width);
  if (device === 'largeTablet') return Math.round(base * 1.25);
  if (device === 'tablet') return Math.round(base * 1.1);
  return base;
}
