import React, { memo } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  View,
  type ModalProps,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeIn, FadeOut } from '../../animations';
import { useTheme } from '../../hooks/useTheme';

export interface ModalComponentProps extends Omit<ModalProps, 'children'> {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  animation?: 'fade' | 'slide' | 'scale';
}

export const ModalComponent = memo(function ModalComponent({
  visible,
  onClose,
  children,
  animation = 'fade',
  ...props
}: ModalComponentProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const entering = animation === 'scale' ? FadeIn : animation === 'slide' ? FadeIn : FadeIn;
  const exiting = FadeOut;

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose} {...props}>
      <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Close modal" />
        <Animated.View
          entering={entering}
          exiting={exiting}
          style={[
            styles.content,
            {
              backgroundColor: theme.colors.card,
              borderRadius: theme.radius.xl,
              ...theme.shadows.xl,
            },
          ]}>
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
});

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.5)' },
  content: { padding: 20, maxHeight: '80%' },
});

// Named export alias
export { ModalComponent as Modal };
