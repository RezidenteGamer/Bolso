import { useRouter } from 'expo-router';
import { FormularioTransacao } from '../../componentes/FormularioTransacao';
import { DadosTransacao, usarTransacoes } from '../../hooks/ContextoTransacoes';

export default function TelaNovaTransacao() {
  const { adicionarTransacao } = usarTransacoes();
  const router = useRouter();

  async function salvar(dados: DadosTransacao) {
    await adicionarTransacao(dados);
    router.back();
  }

  return <FormularioTransacao rotuloAcao="Salvar" aoSalvar={salvar} />;
}
