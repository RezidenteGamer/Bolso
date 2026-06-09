import { Dimensions, StyleSheet, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { CORES } from '../constantes/cores';

interface Props {
  acumulado: number[]; // centavos por dia (acumulado)
}

const LARGURA = Dimensions.get('window').width - 32;

export function GraficoLinha({ acumulado }: Props) {
  // Mostra rótulo só a cada 5 dias para não poluir o eixo X.
  const labels = acumulado.map((_, indice) => {
    const dia = indice + 1;
    return dia === 1 || dia % 5 === 0 ? String(dia) : '';
  });

  const dados = {
    labels,
    datasets: [{ data: acumulado.map((valor) => valor / 100) }],
  };

  return (
    <View style={estilos.container}>
      <LineChart
        data={dados}
        width={LARGURA}
        height={200}
        yAxisLabel="R$ "
        yAxisSuffix=""
        fromZero
        bezier
        withDots={false}
        chartConfig={{
          backgroundGradientFrom: CORES.superficie,
          backgroundGradientTo: CORES.superficie,
          decimalPlaces: 0,
          color: (opacidade = 1) => `rgba(77, 150, 255, ${opacidade})`,
          labelColor: () => CORES.textoSecundario,
        }}
        style={estilos.grafico}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  grafico: {
    borderRadius: 12,
  },
});
