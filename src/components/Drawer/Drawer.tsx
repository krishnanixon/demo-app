import React, { memo } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SlideUp } from '../../animations';
import { useTheme } from '../../hooks/useTheme';
import { useResponsive } from '../../hooks/useResponsive';

export interface DrawerProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  side?: 'left' | 'right';
  width?: number;
}

export const Drawer = memo(function Drawer({
  visible,
  onClose,
  children,
  side = 'left',
  width: propWidth,
}: DrawerProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useResponsive();
  const drawerWidth = propWidth ?? Math.min(screenWidth * 0.8, 320);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.container}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <Animated.View
          entering={SlideUp}
          style={[
            styles.drawer,
            {
              width: drawerWidth,
              backgroundColor: theme.colors.card,
              paddingTop: insets.top + 16,
              paddingBottom: insets.bottom + 16,
              [side]: 0,
              borderColor: theme.colors.border,
            },
          ]}>
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
});

const styles = StyleSheet.create({
  container: { flex: 1 },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.5)' },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    paddingHorizontal: 16,
    borderRightWidth: 1,
  },
});
