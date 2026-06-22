import {
  Easing,
  FadeIn as ReanimatedFadeIn,
  FadeOut as ReanimatedFadeOut,
  SlideInDown,
  SlideInUp,
  SlideOutDown,
  SlideOutUp,
  ZoomIn,
  ZoomOut,
  withTiming,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { ANIMATION_DURATION } from '../constants';

export const FadeIn = ReanimatedFadeIn.duration(ANIMATION_DURATION.normal).easing(
  Easing.out(Easing.cubic),
);

export const FadeOut = ReanimatedFadeOut.duration(ANIMATION_DURATION.fast).easing(
  Easing.in(Easing.cubic),
);

export const SlideUp = SlideInUp.duration(ANIMATION_DURATION.normal).easing(
  Easing.out(Easing.cubic),
);

export const SlideDown = SlideInDown.duration(ANIMATION_DURATION.normal).easing(
  Easing.out(Easing.cubic),
);

export const SlideUpOut = SlideOutUp.duration(ANIMATION_DURATION.fast);
export const SlideDownOut = SlideOutDown.duration(ANIMATION_DURATION.fast);

export const ScaleIn = ZoomIn.duration(ANIMATION_DURATION.normal).easing(
  Easing.out(Easing.cubic),
);

export const ScaleOut = ZoomOut.duration(ANIMATION_DURATION.fast).easing(
  Easing.in(Easing.cubic),
);

/** Hook for press scale animation. */
export function usePressScale(pressedScale = 0.97) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const onPressIn = () => {
    scale.value = withSpring(pressedScale, { damping: 15, stiffness: 300 });
  };

  const onPressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  return { animatedStyle, onPressIn, onPressOut };
}

/** Hook for fade animation controlled by visibility. */
export function useFadeAnimation(visible: boolean, duration = ANIMATION_DURATION.normal) {
  const opacity = useSharedValue(visible ? 1 : 0);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const animate = () => {
    opacity.value = withTiming(visible ? 1 : 0, { duration });
  };

  return { animatedStyle, animate, opacity };
}

export { withTiming, withSpring, useSharedValue, useAnimatedStyle };
