import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EstadoVazio } from '../../componentes/EstadoVazio';
import { ItemTransacao } from '../../componentes/ItemTransacao';
import { SeletorMes } from '../../componentes/SeletorMes';
import { CORES } from '../../constantes/cores';
import { Transacao } from '../../constantes/tipos';
import { usarTransacoes } from '../../hooks/ContextoTransacoes';
import { transacoesDoMes } from '../../hooks/seletores';
import { mesAtual, rotuloDia } from '../../lib/datas';

interface Secao {
  titulo: string;
  data: Transacao[];
}

// Agrupa as transações do mês por dia, mantendo a ordem (mais recente primeiro).
function agruparPorDia(transacoes: Transacao[]): Secao[] {
  const secoes: Secao[] = [];
  let diaAtual = '';
  for (const transacao of transacoes) {
    if (transacao.data !== diaAtual) {
      diaAtual = transacao.data;
      secoes.push({ titulo: rotuloDia(transacao.data), data: [transacao] });
    } else {
      secoes[secoes.length - 1].data.push(transacao);
    }
  }
  return secoes;
}

export default function TelaTransacoes() {
  const { transacoes, carregando } = usarTransacoes();
  const [mes, definirMes] = useState(mesAtual);
  const router = useRouter();
  const insets = useSafeAreaInsets();

  if (carregando) {
    return (
      <View style={estilos.centralizado}>
        <ActivityIndicator size="large" color={CORES.primaria} />
      </View>
    );
  }

  const secoes = agruparPorDia(transacoesDoMes(transacoes, mes));

  return (
    <View style={estilos.container}>
      <SeletorMes mes={mes} aoMudar={definirMes} />

      <SectionList
        sections={secoes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ItemTransacao
            transacao={item}
            aoPressionar={() => router.push(`/transacao/${item.id}`)}
          />
        )}
        renderSectionHeader={({ section }) => (
          <Text style={estilos.cabecalhoSecao}>{section.titulo}</Text>
        )}
        contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
        ListEmptyComponent={
          <EstadoVazio
            emoji="🧾"
            titulo="Nenhuma transação neste mês"
            descricao="Toque no botão + para registrar uma receita ou despesa."
          />
        }
        stickySectionHeadersEnabled={false}
      />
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
  cabecalhoSecao: {
    fontSize: 13,
    fontWeight: '700',
    color: CORES.textoSecundario,
    textTransform: 'capitalize',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 6,
  },
});
