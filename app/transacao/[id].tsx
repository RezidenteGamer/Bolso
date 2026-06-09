import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Alert, TouchableOpacity } from 'react-native';
import { FormularioTransacao } from '../../componentes/FormularioTransacao';
import { CORES } from '../../constantes/cores';
import { DadosTransacao, usarTransacoes } from '../../hooks/ContextoTransacoes';

export default function TelaEditarTransacao() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { obterTransacao, editarTransacao, excluirTransacao } = usarTransacoes();
  const router = useRouter();

  const transacao = obterTransacao(id);

  // Se a transação não existe mais (ex.: já excluída), volta para a lista.
  useEffect(() => {
    if (!transacao) {
      router.back();
    }
  }, [transacao, router]);

  if (!transacao) {
    return null;
  }

  async function salvar(dados: DadosTransacao) {
    await editarTransacao(id, dados);
    router.back();
  }

  function confirmarExclusao() {
    Alert.alert(
      'Excluir transação',
      'Tem certeza que deseja excluir esta transação?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            await excluirTransacao(id);
            router.back();
          },
        },
      ],
    );
  }

  const valorInicial: DadosTransacao = {
    tipo: transacao.tipo,
    valor: transacao.valor,
    categoria: transacao.categoria,
    descricao: transacao.descricao,
    data: transacao.data,
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => (
            <TouchableOpacity onPress={confirmarExclusao}>
              <Ionicons name="trash-outline" size={22} color={CORES.despesa} />
            </TouchableOpacity>
          ),
        }}
      />
      <FormularioTransacao
        valorInicial={valorInicial}
        rotuloAcao="Salvar alterações"
        aoSalvar={salvar}
      />
    </>
  );
}
