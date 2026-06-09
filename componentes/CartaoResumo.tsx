import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { CORES } from '../constantes/cores';
import { formatarBRL } from '../lib/formatacao';

interface Props {
  titulo: string;
  valor: number; // centavos
  cor: string;
  icone: keyof typeof Ionicons.glyphMap;
  destaque?: boolean;
}

export function CartaoResumo({ titulo, valor, cor, icone, destaque }: Props) {
  return (
    <View style={[estilos.cartao, destaque && estilos.cartaoDestaque]}>
      <View style={[estilos.iconeCirculo, { backgroundColor: cor + '22' }]}>
        <Ionicons name={icone} size={18} color={cor} />
      </View>
      <Text style={estilos.titulo}>{titulo}</Text>
      <Text style={[estilos.valor, { color: cor }]} numberOfLines={1} adjustsFontSizeToFit>
        {formatarBRL(valor)}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    flex: 1,
    backgroundColor: CORES.superficie,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: CORES.borda,
  },
  cartaoDestaque: {
    borderColor: CORES.primaria,
  },
  iconeCirculo: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  titulo: {
    fontSize: 12,
    color: CORES.textoSecundario,
    marginBottom: 2,
  },
  valor: {
    fontSize: 16,
    fontWeight: '700',
  },
});
