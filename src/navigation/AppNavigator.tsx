import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SearchScreen } from '../screens/SearchScreen';
import { WordDetailsScreen } from '../screens/WordDetailsScreen';
import { AddWordScreen } from '../screens/AddWordScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen
                    name="Main"
                    component={SearchScreen}
                    options={{
                        title: 'Words',
                        headerTitleStyle: {
                            fontSize: 18,
                        },
                        headerShadowVisible: false,
                    }}
                />

                <Stack.Screen
                    name="WordDetails"
                    component={WordDetailsScreen}
                    options={{ title: 'Details', headerTintColor: '#7E57C2', headerTitleStyle: { color: "#424242" } }}
                />
                <Stack.Screen
                    name="AddWord"
                    component={AddWordScreen}
                    options={{ presentation: 'card', title: 'Add word', headerTintColor: '#7E57C2', headerTitleStyle: { color: "#424242" } }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};
