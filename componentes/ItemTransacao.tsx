import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { obterCategoria } from '../constantes/categorias';
import { CORES } from '../constantes/cores';
import { Transacao } from '../constantes/tipos';
import { formatarBRL } from '../lib/formatacao';

interface Props {
  transacao: Transacao;
  aoPressionar: () => void;
}

export function ItemTransacao({ transacao, aoPressionar }: Props) {
  const categoria = obterCategoria(transacao.categoria);
  const ehDespesa = transacao.tipo === 'despesa';
  const cor = ehDespesa ? CORES.despesa : CORES.receita;
  const sinal = ehDespesa ? '-' : '+';
  const titulo = transacao.descricao.trim() || categoria.nome;

  return (
    <TouchableOpacity style={estilos.container} onPress={aoPressionar}>
      <View style={[estilos.iconeCirculo, { backgroundColor: categoria.cor + '22' }]}>
        <Ionicons
          name={categoria.icone as keyof typeof Ionicons.glyphMap}
          size={20}
          color={categoria.cor}
        />
      </View>

      <View style={estilos.centro}>
        <Text style={estilos.titulo} numberOfLines={1}>
          {titulo}
        </Text>
        <Text style={estilos.categoria}>{categoria.nome}</Text>
      </View>

      <Text style={[estilos.valor, { color: cor }]}>
        {sinal} {formatarBRL(transacao.valor)}
      </Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: CORES.superficie,
  },
  iconeCirculo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  centro: {
    flex: 1,
  },
  titulo: {
    fontSize: 15,
    fontWeight: '500',
    color: CORES.texto,
  },
  categoria: {
    fontSize: 13,
    color: CORES.textoSecundario,
    marginTop: 2,
  },
  valor: {
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 8,
  },
});
