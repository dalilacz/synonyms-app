import { SynonymsProvider } from './src/context/SynonymContext';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';

export default function App() {
  return (
    <PaperProvider>
      <SafeAreaProvider>
        <SynonymsProvider>
          <AppNavigator />
        </SynonymsProvider>
      </SafeAreaProvider>
    </PaperProvider>

  );
}
