import { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CartaoResumo } from '../../componentes/CartaoResumo';
import { GraficoBarras } from '../../componentes/GraficoBarras';
import { GraficoLinha } from '../../componentes/GraficoLinha';
import { GraficoPizza } from '../../componentes/GraficoPizza';
import { SeletorMes } from '../../componentes/SeletorMes';
import { CORES } from '../../constantes/cores';
import { usarTransacoes } from '../../hooks/ContextoTransacoes';
import {
  acumuladoDiario,
  despesasPorCategoria,
  despesasUltimosSeisMeses,
  resumoDoMes,
} from '../../hooks/seletores';
import { mesAtual } from '../../lib/datas';

export default function TelaDashboard() {
  const { transacoes, carregando, carregarDadosExemplo } = usarTransacoes();
  const [mes, definirMes] = useState(mesAtual);
  const insets = useSafeAreaInsets();

  if (carregando) {
    return (
      <View style={estilos.centralizado}>
        <ActivityIndicator size="large" color={CORES.primaria} />
      </View>
    );
  }

  const resumo = resumoDoMes(transacoes, mes);
  const fatias = despesasPorCategoria(transacoes, mes);
  const barras = despesasUltimosSeisMeses(transacoes, mes);
  const acumulado = acumuladoDiario(transacoes, mes);

  return (
    <View style={estilos.container}>
      <SeletorMes mes={mes} aoMudar={definirMes} />

      <ScrollView contentContainerStyle={[estilos.conteudo, { paddingBottom: insets.bottom + 90 }]}>
        {transacoes.length === 0 && (
          <View style={estilos.cartaoExemplo}>
            <Text style={estilos.tituloExemplo}>👋 Comece por aqui</Text>
            <Text style={estilos.textoExemplo}>
              Você ainda não tem transações. Carregue alguns dados de exemplo
              para conhecer os gráficos.
            </Text>
            <TouchableOpacity
              style={estilos.botaoExemplo}
              onPress={carregarDadosExemplo}
            >
              <Text style={estilos.textoBotaoExemplo}>Carregar dados de exemplo</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Cards de resumo */}
        <View style={estilos.linhaCards}>
          <CartaoResumo
            titulo="Saldo"
            valor={resumo.saldo}
            cor={resumo.saldo >= 0 ? CORES.receita : CORES.despesa}
            icone="wallet"
            destaque
          />
        </View>
        <View style={estilos.linhaCards}>
          <CartaoResumo
            titulo="Receitas"
            valor={resumo.receitas}
            cor={CORES.receita}
            icone="arrow-down-circle"
          />
          <CartaoResumo
            titulo="Despesas"
            valor={resumo.despesas}
            cor={CORES.despesa}
            icone="arrow-up-circle"
          />
        </View>

        {/* Gráfico de pizza */}
        <View style={estilos.bloco}>
          <Text style={estilos.tituloBloco}>Despesas por categoria</Text>
          <GraficoPizza fatias={fatias} />
        </View>

        {/* Gráfico de barras */}
        <View style={estilos.bloco}>
          <Text style={estilos.tituloBloco}>Despesas — últimos 6 meses</Text>
          <GraficoBarras barras={barras} />
        </View>

        {/* Gráfico de linha */}
        <View style={estilos.bloco}>
          <Text style={estilos.tituloBloco}>Gasto acumulado no mês</Text>
          <GraficoLinha acumulado={acumulado} />
        </View>
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  centralizado: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: CORES.fundo,
  },
  conteudo: {
    padding: 16,
    gap: 12,
  },
  linhaCards: {
    flexDirection: 'row',
    gap: 12,
  },
  bloco: {
    backgroundColor: CORES.superficie,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: CORES.borda,
  },
  tituloBloco: {
    fontSize: 15,
    fontWeight: '700',
    color: CORES.texto,
    marginBottom: 12,
  },
  cartaoExemplo: {
    backgroundColor: CORES.destaqueSuave,
    borderRadius: 14,
    padding: 16,
  },
  tituloExemplo: {
    fontSize: 16,
    fontWeight: '700',
    color: CORES.texto,
    marginBottom: 6,
  },
  textoExemplo: {
    fontSize: 14,
    color: CORES.texto,
    marginBottom: 12,
  },
  botaoExemplo: {
    backgroundColor: CORES.primaria,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  textoBotaoExemplo: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
  },
});
