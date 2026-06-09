import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { CORES } from '../constantes/cores';

interface Props {
  aoPressionar: () => void;
}

export function BotaoFlutuante({ aoPressionar }: Props) {
  return (
    <TouchableOpacity
      style={estilos.botao}
      onPress={aoPressionar}
      accessibilityLabel="Nova transação"
      activeOpacity={0.85}
    >
      <Ionicons name="add" size={32} color="#FFFFFF" />
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botao: {
    position: 'absolute',
    right: 20,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: CORES.primaria,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
});
