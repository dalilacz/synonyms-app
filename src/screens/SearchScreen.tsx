import React, { useMemo, useState } from 'react';
import {
    TextInput,
    List,
    HelperText,
    FAB,
} from 'react-native-paper';
import { useSynonyms } from '../context/SynonymContext';
import { STRINGS } from '../resources/strings';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { View, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<
    RootStackParamList,
    'Main'
>;

export const SearchScreen = ({ navigation }: Props) => {
    const { service, refresh } = useSynonyms();
    const [query, setQuery] = useState('');
    const showHint = query.length > 0 && query.length < 3;
    const insets = useSafeAreaInsets();

    const words = useMemo(() => {
        return service.getAllWords();
    }, [service, refresh]);

    const filteredWords = useMemo(() => {
        const filter = query.trim().toLowerCase();

        if (filter.length < 3) {
            return words;
        }

        const directMatches = words.filter(w => w.includes(filter));

        const synonymMatches = directMatches.flatMap(word =>
            service.getSynonyms(word)
        );

        return Array.from(
            new Set([...directMatches, ...synonymMatches])
        );
    }, [query, words]);

    return (
        <View style={{ flex: 1 }}>
            <FlatList
                data={filteredWords}
                keyExtractor={(item) => item}
                contentContainerStyle={{
                    paddingHorizontal: 16,
                    paddingTop: 16,
                    paddingBottom: insets.bottom + 96,
                }}
                ListHeaderComponent={
                    <>
                        <TextInput
                            label={STRINGS.search.label}
                            value={query}
                            onChangeText={setQuery}
                            mode="outlined"
                        />

                        <HelperText type="info" visible={showHint}>
                            {STRINGS.search.minCharsError}
                        </HelperText>
                    </>
                }
                renderItem={({ item: word }) => (
                    <List.Item
                        title={word}
                        onPress={() =>
                            navigation.navigate('WordDetails', { word })
                        }
                        right={props => (
                            <List.Icon {...props} icon="chevron-right" />
                        )}
                    />
                )}
                ListEmptyComponent={
                    query.length >= 3 ? (
                        <HelperText type="info" visible>
                            {STRINGS.search.noResults(query)}
                        </HelperText>
                    ) : null
                }
            />

            <FAB
                icon="plus"
                onPress={() => navigation.navigate('AddWord')}
                style={{
                    position: 'absolute',
                    right: 32,
                    bottom: insets.bottom + 32,
                }}
            />
        </View>
    );
};
