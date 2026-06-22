import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { Button } from '../Button';
import { Modal } from '../Modal';
import { Text } from '../Text';

export interface DialogProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: React.ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
  destructive?: boolean;
}

export const Dialog = memo(function Dialog({
  visible,
  onClose,
  title,
  description,
  children,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  onConfirm,
  destructive = false,
}: DialogProps) {
  const theme = useTheme();

  return (
    <Modal visible={visible} onClose={onClose} animation="scale">
      <View style={styles.content}>
        <Text variant="h4">{title}</Text>
        {description ? (
          <Text variant="muted" muted style={styles.description}>
            {description}
          </Text>
        ) : null}
        {children}
        <View style={styles.actions}>
          <Button variant="outline" size="md" onPress={onClose}>
            {cancelLabel}
          </Button>
          {onConfirm ? (
            <Button
              variant={destructive ? 'destructive' : 'default'}
              size="md"
              onPress={() => {
                onConfirm();
                onClose();
              }}>
              {confirmLabel}
            </Button>
          ) : null}
        </View>
      </View>
    </Modal>
  );
});

const styles = StyleSheet.create({
  content: { gap: 12 },
  description: { marginTop: 4 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 16 },
});
