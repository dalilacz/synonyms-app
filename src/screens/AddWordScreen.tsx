import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import {
    TextInput,
    Button,
    List,
    IconButton,
    Snackbar,
} from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSynonyms } from '../context/SynonymContext';
import { STRINGS } from '../resources/strings';
import { useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SynonymErrorDialog } from '../components/SynonymErrorDialog';

type Props = NativeStackScreenProps<RootStackParamList, 'AddWord'>;

const styles = StyleSheet.create({
    footer: {
        paddingHorizontal: 16,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#eee',
        backgroundColor: 'white',
    },
});

export const AddWordScreen = ({ navigation }: Props) => {
    const { service, refresh } = useSynonyms();
    const theme = useTheme();
    const insets = useSafeAreaInsets();

    const [word, setWord] = useState('');
    const [synonymInput, setSynonymInput] = useState('');
    const [synonyms, setSynonyms] = useState<string[]>([]);
    const [duplicateSynonym, setDuplicateSynonym] = useState<string | null>(null);
    const [showSuccess, setShowSuccess] = useState(false);

    const canSave = word.trim().length > 0 && synonyms.length > 0;

    const linkSynonymsToList = () => {
        const value = synonymInput.trim().toLowerCase();
        if (!value || synonyms.includes(value)) return;

        setSynonyms(prev => [...prev, value]);
        setSynonymInput('');
    };

    const removeSynonym = (syn: string) => {
        setSynonyms(prev => prev.filter(s => s !== syn));
    };

    const handleSave = () => {
        const mainWord = word.trim().toLowerCase();
        if (!mainWord || synonyms.length === 0) return;

        for (const syn of synonyms) {
            const result = service.linkSynonyms(mainWord, syn);
            if (!result) {
                setDuplicateSynonym(syn);
                return;
            }
        }

        refresh();
        setShowSuccess(true);

        setWord('');
        setSynonyms([]);
        setSynonymInput('');
    };


    return (
        <View style={{ flex: 1 }}>
            <ScrollView
                contentContainerStyle={{
                    padding: 16,
                    paddingBottom: 120,
                }}
                keyboardShouldPersistTaps="handled"
            >
                <TextInput
                    label={STRINGS.manage.wordLabel}
                    value={word}
                    onChangeText={setWord}
                    mode="outlined"
                />

                <View
                    style={{
                        flexDirection: 'row',
                        marginTop: 16,
                        alignItems: 'center',
                    }}
                >
                    <TextInput
                        label={STRINGS.manage.synonymLabel}
                        value={synonymInput}
                        onChangeText={setSynonymInput}
                        mode="outlined"
                        style={{ flex: 1 }}
                    />

                    <IconButton
                        icon="plus"
                        size={28}
                        iconColor={theme.colors.primary}
                        style={{
                            marginLeft: 8,
                            backgroundColor: theme.colors.primaryContainer,
                        }}
                        onPress={linkSynonymsToList}
                        disabled={!synonymInput.trim()}
                    />
                </View>

                <List.Section>
                    {synonyms.map(syn => (
                        <List.Item
                            key={syn}
                            title={syn}
                            right={() => (
                                <IconButton
                                    icon="close"
                                    onPress={() => removeSynonym(syn)}
                                />
                            )}
                        />
                    ))}
                </List.Section>
            </ScrollView>

            <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
                <Button
                    mode="contained"
                    onPress={handleSave}
                    disabled={!canSave}
                >
                    {STRINGS.common.save}
                </Button>

                <View style={{ height: 8 }} />

                <Button onPress={() => navigation.goBack()}>
                    {STRINGS.common.cancel}
                </Button>
            </View>

            <SynonymErrorDialog
                visible={!!duplicateSynonym}
                word={word}
                synonym={duplicateSynonym}
                onDismiss={() => setDuplicateSynonym(null)}
            />

            <Snackbar
                visible={showSuccess}
                onDismiss={() => setShowSuccess(false)}
                duration={2000}
            >
                {STRINGS.common.added}
            </Snackbar>
        </View>
    );
};
