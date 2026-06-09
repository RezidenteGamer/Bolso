import { Ionicons } from '@expo/vector-icons';
import { addDays, isToday, parseISO, subDays } from 'date-fns';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { categoriasPorTipo } from '../constantes/categorias';
import { CORES } from '../constantes/cores';
import { IdCategoria, TipoTransacao } from '../constantes/tipos';
import { DadosTransacao } from '../hooks/ContextoTransacoes';
import { hojeISO } from '../lib/datas';
import { aplicarMascaraMoeda, textoParaCentavos } from '../lib/formatacao';

interface Props {
  valorInicial?: DadosTransacao;
  rotuloAcao: string;
  aoSalvar: (dados: DadosTransacao) => void;
}

const MAX_DESCRICAO = 60;

export function FormularioTransacao({
  valorInicial,
  rotuloAcao,
  aoSalvar,
}: Props) {
  const [tipo, definirTipo] = useState<TipoTransacao>(
    valorInicial?.tipo ?? 'despesa',
  );
  const [textoValor, definirTextoValor] = useState(
    valorInicial ? aplicarMascaraMoeda(String(valorInicial.valor)) : '',
  );
  const [categoria, definirCategoria] = useState<IdCategoria | null>(
    valorInicial?.categoria ?? null,
  );
  const [descricao, definirDescricao] = useState(valorInicial?.descricao ?? '');
  const [data, definirData] = useState(valorInicial?.data ?? hojeISO());

  const categorias = categoriasPorTipo(tipo);
  const centavos = textoParaCentavos(textoValor);
  const podeSalvar = centavos > 0 && categoria !== null;

  function trocarTipo(novoTipo: TipoTransacao) {
    if (novoTipo === tipo) {
      return;
    }
    definirTipo(novoTipo);
    definirCategoria(null); // categorias mudam conforme o tipo (RF01.3)
  }

  function mudarDia(passo: number) {
    const nova = passo < 0 ? subDays(parseISO(data), 1) : addDays(parseISO(data), 1);
    if (nova.getTime() > new Date().setHours(23, 59, 59, 999)) {
      return; // não permite datas futuras
    }
    definirData(format(nova, 'yyyy-MM-dd'));
  }

  function salvar() {
    if (!podeSalvar || categoria === null) {
      return;
    }
    aoSalvar({
      tipo,
      valor: centavos,
      categoria,
      descricao: descricao.trim(),
      data,
    });
  }

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo}>
      {/* Tipo */}
      <View style={estilos.seletorTipo}>
        <TouchableOpacity
          style={[estilos.abaTipo, tipo === 'despesa' && estilos.abaDespesa]}
          onPress={() => trocarTipo('despesa')}
        >
          <Text
            style={[
              estilos.textoAba,
              tipo === 'despesa' && estilos.textoAbaAtiva,
            ]}
          >
            Despesa
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[estilos.abaTipo, tipo === 'receita' && estilos.abaReceita]}
          onPress={() => trocarTipo('receita')}
        >
          <Text
            style={[
              estilos.textoAba,
              tipo === 'receita' && estilos.textoAbaAtiva,
            ]}
          >
            Receita
          </Text>
        </TouchableOpacity>
      </View>

      {/* Valor */}
      <Text style={estilos.rotulo}>Valor</Text>
      <View style={estilos.campoValor}>
        <Text style={estilos.prefixoMoeda}>R$</Text>
        <TextInput
          style={estilos.entradaValor}
          value={textoValor}
          onChangeText={(texto) => definirTextoValor(aplicarMascaraMoeda(texto))}
          keyboardType="numeric"
          placeholder="0,00"
          placeholderTextColor={CORES.borda}
        />
      </View>

      {/* Categoria */}
      <Text style={estilos.rotulo}>Categoria</Text>
      <View style={estilos.gradeCategorias}>
        {categorias.map((cat) => {
          const selecionada = categoria === cat.id;
          return (
            <TouchableOpacity
              key={cat.id}
              style={[
                estilos.chipCategoria,
                selecionada && { borderColor: cat.cor, backgroundColor: cat.cor + '22' },
              ]}
              onPress={() => definirCategoria(cat.id)}
            >
              <Ionicons
                name={cat.icone as keyof typeof Ionicons.glyphMap}
                size={18}
                color={cat.cor}
              />
              <Text style={estilos.textoChip}>{cat.nome}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Data */}
      <Text style={estilos.rotulo}>Data</Text>
      <View style={estilos.campoData}>
        <TouchableOpacity onPress={() => mudarDia(-1)} style={estilos.setaData}>
          <Ionicons name="chevron-back" size={20} color={CORES.primaria} />
        </TouchableOpacity>
        <View style={estilos.textoDataContainer}>
          <Text style={estilos.textoData}>
            {format(parseISO(data), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
          </Text>
          {!isToday(parseISO(data)) && (
            <TouchableOpacity onPress={() => definirData(hojeISO())}>
              <Text style={estilos.botaoHoje}>Hoje</Text>
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity
          onPress={() => mudarDia(1)}
          style={[estilos.setaData, isToday(parseISO(data)) && estilos.setaDesabilitada]}
          disabled={isToday(parseISO(data))}
        >
          <Ionicons
            name="chevron-forward"
            size={20}
            color={isToday(parseISO(data)) ? CORES.borda : CORES.primaria}
          />
        </TouchableOpacity>
      </View>

      {/* Descrição */}
      <Text style={estilos.rotulo}>Descrição (opcional)</Text>
      <TextInput
        style={estilos.entradaDescricao}
        value={descricao}
        onChangeText={(texto) => definirDescricao(texto.slice(0, MAX_DESCRICAO))}
        placeholder="Ex.: Mercado da esquina"
        placeholderTextColor={CORES.borda}
        maxLength={MAX_DESCRICAO}
      />

      {/* Salvar */}
      <TouchableOpacity
        style={[estilos.botaoSalvar, !podeSalvar && estilos.botaoDesabilitado]}
        onPress={salvar}
        disabled={!podeSalvar}
      >
        <Text style={estilos.textoSalvar}>{rotuloAcao}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CORES.fundo,
  },
  conteudo: {
    padding: 16,
    paddingBottom: 40,
  },
  seletorTipo: {
    flexDirection: 'row',
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: CORES.borda,
  },
  abaTipo: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 9,
  },
  abaDespesa: {
    backgroundColor: CORES.despesa,
  },
  abaReceita: {
    backgroundColor: CORES.receita,
  },
  textoAba: {
    fontSize: 15,
    fontWeight: '600',
    color: CORES.textoSecundario,
  },
  textoAbaAtiva: {
    color: '#FFFFFF',
  },
  rotulo: {
    fontSize: 14,
    fontWeight: '600',
    color: CORES.textoSecundario,
    marginBottom: 8,
    marginTop: 8,
  },
  campoValor: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: CORES.borda,
  },
  prefixoMoeda: {
    fontSize: 20,
    fontWeight: '600',
    color: CORES.textoSecundario,
    marginRight: 8,
  },
  entradaValor: {
    flex: 1,
    fontSize: 24,
    fontWeight: '700',
    color: CORES.texto,
    paddingVertical: 12,
  },
  gradeCategorias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chipCategoria: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: CORES.borda,
    backgroundColor: CORES.superficie,
  },
  textoChip: {
    fontSize: 14,
    color: CORES.texto,
  },
  campoData: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: CORES.borda,
  },
  setaData: {
    padding: 8,
  },
  setaDesabilitada: {
    opacity: 0.5,
  },
  textoDataContainer: {
    alignItems: 'center',
  },
  textoData: {
    fontSize: 15,
    fontWeight: '600',
    color: CORES.texto,
  },
  botaoHoje: {
    fontSize: 12,
    color: CORES.primaria,
    marginTop: 2,
  },
  entradaDescricao: {
    backgroundColor: CORES.superficie,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: CORES.texto,
    borderWidth: 1,
    borderColor: CORES.borda,
  },
  botaoSalvar: {
    backgroundColor: CORES.primaria,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  botaoDesabilitado: {
    backgroundColor: CORES.borda,
  },
  textoSalvar: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
