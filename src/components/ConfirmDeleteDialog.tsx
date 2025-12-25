import React from 'react';
import { Dialog, Portal, Button, Text } from 'react-native-paper';
import { STRINGS } from '../resources/strings';

type Props = {
    visible: boolean;
    title?: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
};

export const ConfirmDeleteDialog = ({
    visible,
    title,
    message,
    confirmLabel = STRINGS.common.delete,
    cancelLabel = STRINGS.common.cancel,
    onConfirm,
    onCancel,
}: Props) => {
    return (
        <Portal>
            <Dialog visible={visible} onDismiss={onCancel}>
                {title && <Dialog.Title>{title}</Dialog.Title>}

                <Dialog.Content>
                    <Text>{message}</Text>
                </Dialog.Content>

                <Dialog.Actions>
                    <Button onPress={onCancel}>{cancelLabel}</Button>
                    <Button onPress={onConfirm}>{confirmLabel}</Button>
                </Dialog.Actions>
            </Dialog>
        </Portal>
    );
};
