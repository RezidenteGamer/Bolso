import { Dimensions, StyleSheet, View } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { CORES } from '../constantes/cores';
import { BarraMes } from '../hooks/seletores';

interface Props {
  barras: BarraMes[];
}

const LARGURA = Dimensions.get('window').width - 32;

export function GraficoBarras({ barras }: Props) {
  const dados = {
    labels: barras.map((barra) => barra.rotulo),
    datasets: [
      {
        data: barras.map((barra) => barra.total / 100),
        // Destaca o mês atual com uma cor diferente (RF07.1).
        colors: barras.map((barra) =>
          barra.atual
            ? () => CORES.primaria
            : () => CORES.destaqueSuave,
        ),
      },
    ],
  };

  return (
    <View style={estilos.container}>
      <BarChart
        data={dados}
        width={LARGURA}
        height={200}
        yAxisLabel="R$ "
        yAxisSuffix=""
        fromZero
        withCustomBarColorFromData
        flatColor
        showValuesOnTopOfBars={false}
        chartConfig={{
          backgroundGradientFrom: CORES.superficie,
          backgroundGradientTo: CORES.superficie,
          decimalPlaces: 0,
          color: () => CORES.textoSecundario,
          labelColor: () => CORES.textoSecundario,
          barPercentage: 0.6,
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
