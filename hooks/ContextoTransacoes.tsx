import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Transacao } from '../constantes/tipos';
import { carregarTransacoes, salvarTransacoes } from '../lib/armazenamento';
import { gerarDadosExemplo } from '../lib/dadosExemplo';
import { gerarId } from '../lib/id';

// Dados de uma transação sem os campos gerados pelo app (id e criadaEm).
export type DadosTransacao = Omit<Transacao, 'id' | 'criadaEm'>;

interface ValorContexto {
  transacoes: Transacao[];
  carregando: boolean;
  adicionarTransacao: (dados: DadosTransacao) => Promise<void>;
  editarTransacao: (id: string, dados: DadosTransacao) => Promise<void>;
  excluirTransacao: (id: string) => Promise<void>;
  carregarDadosExemplo: () => Promise<void>;
  obterTransacao: (id: string) => Transacao | undefined;
}

const ContextoTransacoes = createContext<ValorContexto | undefined>(undefined);

export function ProvedorTransacoes({ children }: { children: React.ReactNode }) {
  const [transacoes, definirTransacoes] = useState<Transacao[]>([]);
  const [carregando, definirCarregando] = useState(true);

  useEffect(() => {
    carregarTransacoes()
      .then(definirTransacoes)
      .finally(() => definirCarregando(false));
  }, []);

  // Toda alteração grava imediatamente no AsyncStorage (RF10.1).
  const persistir = useCallback(async (novas: Transacao[]) => {
    definirTransacoes(novas);
    await salvarTransacoes(novas);
  }, []);

  const adicionarTransacao = useCallback(
    async (dados: DadosTransacao) => {
      const nova: Transacao = {
        ...dados,
        id: gerarId(),
        criadaEm: new Date().toISOString(),
      };
      await persistir([...transacoes, nova]);
    },
    [transacoes, persistir],
  );

  const editarTransacao = useCallback(
    async (id: string, dados: DadosTransacao) => {
      const novas = transacoes.map((transacao) =>
        transacao.id === id ? { ...transacao, ...dados } : transacao,
      );
      await persistir(novas);
    },
    [transacoes, persistir],
  );

  const excluirTransacao = useCallback(
    async (id: string) => {
      await persistir(transacoes.filter((transacao) => transacao.id !== id));
    },
    [transacoes, persistir],
  );

  const carregarDadosExemplo = useCallback(async () => {
    await persistir(gerarDadosExemplo());
  }, [persistir]);

  const obterTransacao = useCallback(
    (id: string) => transacoes.find((transacao) => transacao.id === id),
    [transacoes],
  );

  const valor = useMemo<ValorContexto>(
    () => ({
      transacoes,
      carregando,
      adicionarTransacao,
      editarTransacao,
      excluirTransacao,
      carregarDadosExemplo,
      obterTransacao,
    }),
    [
      transacoes,
      carregando,
      adicionarTransacao,
      editarTransacao,
      excluirTransacao,
      carregarDadosExemplo,
      obterTransacao,
    ],
  );

  return (
    <ContextoTransacoes.Provider value={valor}>
      {children}
    </ContextoTransacoes.Provider>
  );
}

export function usarTransacoes(): ValorContexto {
  const contexto = useContext(ContextoTransacoes);
  if (!contexto) {
    throw new Error('usarTransacoes deve ser usado dentro de ProvedorTransacoes');
  }
  return contexto;
}
