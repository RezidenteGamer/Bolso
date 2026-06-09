import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CORES } from '../constantes/cores';
import { ProvedorTransacoes } from '../hooks/ContextoTransacoes';

export default function LayoutRaiz() {
  return (
    <SafeAreaProvider>
      <ProvedorTransacoes>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: CORES.superficie },
            headerTintColor: CORES.texto,
            contentStyle: { backgroundColor: CORES.fundo },
          }}
        >
          <Stack.Screen name="(abas)" options={{ headerShown: false }} />
          <Stack.Screen
            name="transacao/nova"
            options={{ presentation: 'modal', title: 'Nova transação' }}
          />
          <Stack.Screen
            name="transacao/[id]"
            options={{ presentation: 'modal', title: 'Editar transação' }}
          />
        </Stack>
      </ProvedorTransacoes>
    </SafeAreaProvider>
  );
}
