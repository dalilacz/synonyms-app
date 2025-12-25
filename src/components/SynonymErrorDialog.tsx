import React from 'react';
import { Portal, Dialog, Button, Text } from 'react-native-paper';
import { STRINGS } from '../resources/strings';

type Props = {
  visible: boolean;
  word: string;
  synonym: string | null;
  onDismiss: () => void;
};

export const SynonymErrorDialog = ({
  visible,
  word,
  synonym,
  onDismiss,
}: Props) => {
  if (!synonym) return null;

  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onDismiss}>
        <Dialog.Title>
          {STRINGS.dialogs.synonymAlreadyExistsTitle}
        </Dialog.Title>

        <Dialog.Content>
          <Text>
            {STRINGS.dialogs.synonymAlreadyExistsMessage(
              synonym,
              word
            )}
          </Text>
        </Dialog.Content>

        <Dialog.Actions>
          <Button onPress={onDismiss}>
            {STRINGS.dialogs.ok}
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};
