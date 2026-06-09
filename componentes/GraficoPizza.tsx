import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { CORES } from '../constantes/cores';
import { FatiaCategoria } from '../hooks/seletores';
import { formatarBRL } from '../lib/formatacao';
import { EstadoVazio } from './EstadoVazio';

interface Props {
  fatias: FatiaCategoria[];
}

const LARGURA = Dimensions.get('window').width - 32;

export function GraficoPizza({ fatias }: Props) {
  if (fatias.length === 0) {
    return (
      <EstadoVazio
        emoji="🍕"
        titulo="Nenhuma despesa neste mês"
        descricao="Registre seu primeiro gasto para ver a distribuição por categoria."
      />
    );
  }

  const dados = fatias.map((fatia) => ({
    nome: fatia.nome,
    valor: fatia.valor,
    color: fatia.cor,
    legendFontColor: CORES.texto,
    legendFontSize: 12,
  }));

  return (
    <View>
      <PieChart
        data={dados}
        width={LARGURA}
        height={200}
        accessor="valor"
        backgroundColor="transparent"
        paddingLeft="0"
        hasLegend={false}
        center={[LARGURA / 4, 0]}
        chartConfig={{
          color: () => CORES.texto,
        }}
      />

      <View style={estilos.legenda}>
        {fatias.map((fatia) => (
          <View key={fatia.categoria} style={estilos.itemLegenda}>
            <View style={[estilos.bolinha, { backgroundColor: fatia.cor }]} />
            <Text style={estilos.nome} numberOfLines={1}>
              {fatia.nome}
            </Text>
            <Text style={estilos.valor}>{formatarBRL(fatia.valor)}</Text>
            <Text style={estilos.percentual}>
              {fatia.percentual.toFixed(0)}%
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  legenda: {
    marginTop: 8,
  },
  itemLegenda: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
  },
  bolinha: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  nome: {
    flex: 1,
    fontSize: 14,
    color: CORES.texto,
  },
  valor: {
    fontSize: 14,
    fontWeight: '600',
    color: CORES.texto,
    marginRight: 8,
  },
  percentual: {
    fontSize: 13,
    color: CORES.textoSecundario,
    width: 40,
    textAlign: 'right',
  },
});
