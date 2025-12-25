import React, { useLayoutEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
import {
    List,
    IconButton,
    Text,
} from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { useSynonyms } from '../context/SynonymContext';
import { STRINGS } from '../resources/strings';
import { ConfirmDeleteDialog } from '../components/ConfirmDeleteDialog';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'WordDetails'
>;

export const WordDetailsScreen = ({ route, navigation }: Props) => {
    const { word } = route.params;
    const { service, refresh } = useSynonyms();
    const [showDeleteWord, setShowDeleteWord] = useState(false);
    const [synonymToDelete, setSynonymToDelete] = useState<string | null>(null);
    const synonyms = service.getSynonyms(word);
    const hasNoSynonyms = synonyms.length === 0;

    const handleConfirmDeleteSynonym = () => {
        if (!synonymToDelete) return;

        service.deleteSynonym(word, synonymToDelete);
        refresh();
        setSynonymToDelete(null);
    };

    const handleConfirmDeleteWord = () => {
        service.deleteWord(word);
        refresh();
        setShowDeleteWord(false);
        navigation.goBack();
    };

    const capitalizeTitle = (text: string) =>
        text.charAt(0).toUpperCase() + text.slice(1);


    useLayoutEffect(() => {
        navigation.setOptions({
            title: capitalizeTitle(word),
            headerRight: () => (
                <IconButton
                    icon="trash-can-outline"
                    iconColor="#757575"
                    onPress={() => setShowDeleteWord(true)}
                />

            ),
        });
    }, [navigation, word]);



    return (
        <View style={{ flex: 1 }}>
            <FlatList
                data={synonyms}
                keyExtractor={(item) => `${word}-${item}`}
                contentContainerStyle={{
                    padding: 16,
                    paddingBottom: 32,
                }}
                ListHeaderComponent={
                    <Text
                        variant="titleMedium"
                        style={{ marginBottom: 8, opacity: 0.7 }}
                    >
                        {STRINGS.manage.synonymLabel}
                    </Text>
                }
                renderItem={({ item: syn }) => (
                    <List.Item
                        title={syn}
                        style={{
                            backgroundColor: '#F5F5F5',
                            borderRadius: 12,
                            marginBottom: 8,
                        }}
                        right={() => (
                            <IconButton
                                icon="minus-circle-outline"
                                iconColor="#9E9E9E"
                                onPress={() => setSynonymToDelete(syn)}
                            />
                        )}
                    />
                )}
                ListEmptyComponent={
                    hasNoSynonyms ? (
                        <View style={{ alignItems: 'center', marginTop: 48 }}>
                            <Text style={{ opacity: 0.5 }}>
                                {STRINGS.details.noSynonyms}
                            </Text>
                        </View>
                    ) : null
                }
            />

            <ConfirmDeleteDialog
                visible={!!synonymToDelete}
                message={STRINGS.details.deleteSynonymConfirm(synonymToDelete ?? '')}
                onCancel={() => setSynonymToDelete(null)}
                onConfirm={handleConfirmDeleteSynonym}
            />

            <ConfirmDeleteDialog
                visible={showDeleteWord}
                message={STRINGS.details.deleteWordConfirm(word)}
                onCancel={() => setShowDeleteWord(false)}
                onConfirm={handleConfirmDeleteWord}
            />
        </View>
    );

};
