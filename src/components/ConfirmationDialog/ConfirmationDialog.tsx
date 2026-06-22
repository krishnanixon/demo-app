import React, { memo } from 'react';
import { Dialog, type DialogProps } from '../Dialog';

export interface ConfirmationDialogProps extends Omit<DialogProps, 'onConfirm'> {
  onConfirm: () => void;
}

/** Pre-configured confirmation dialog. */
export const ConfirmationDialog = memo(function ConfirmationDialog({
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  ...props
}: ConfirmationDialogProps) {
  return (
    <Dialog
      confirmLabel={confirmLabel}
      cancelLabel={cancelLabel}
      destructive={destructive}
      {...props}
    />
  );
});
