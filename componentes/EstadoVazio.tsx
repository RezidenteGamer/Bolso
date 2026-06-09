import { StyleSheet, Text, View } from 'react-native';
import { CORES } from '../constantes/cores';

interface Props {
  emoji: string;
  titulo: string;
  descricao: string;
}

export function EstadoVazio({ emoji, titulo, descricao }: Props) {
  return (
    <View style={estilos.container}>
      <Text style={estilos.emoji}>{emoji}</Text>
      <Text style={estilos.titulo}>{titulo}</Text>
      <Text style={estilos.descricao}>{descricao}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    paddingHorizontal: 24,
  },
  emoji: {
    fontSize: 44,
    marginBottom: 12,
  },
  titulo: {
    fontSize: 16,
    fontWeight: '600',
    color: CORES.texto,
    marginBottom: 4,
    textAlign: 'center',
  },
  descricao: {
    fontSize: 14,
    color: CORES.textoSecundario,
    textAlign: 'center',
  },
});
