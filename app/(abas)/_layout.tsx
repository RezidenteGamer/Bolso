import { Ionicons } from '@expo/vector-icons';
import { Tabs, useRouter } from 'expo-router';
import { View } from 'react-native';
import { BotaoFlutuante } from '../../componentes/BotaoFlutuante';
import { CORES } from '../../constantes/cores';

export default function LayoutAbas() {
  const router = useRouter();

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: CORES.primaria,
          tabBarInactiveTintColor: CORES.textoSecundario,
          headerStyle: { backgroundColor: CORES.superficie },
          headerTintColor: CORES.texto,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Dashboard',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="pie-chart" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="transacoes"
          options={{
            title: 'Transações',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="list" size={size} color={color} />
            ),
          }}
        />
      </Tabs>

      <BotaoFlutuante aoPressionar={() => router.push('/transacao/nova')} />
    </View>
  );
}
