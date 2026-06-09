import { parseISO } from 'date-fns';
import { obterCategoria } from '../constantes/categorias';
import { IdCategoria, Transacao } from '../constantes/tipos';
import {
  diasNoMes,
  MesAno,
  pertenceAoMes,
  rotuloMesCurto,
  ultimosSeisMeses,
} from '../lib/datas';

// Transações do mês selecionado, ordenadas da mais recente para a mais antiga.
export function transacoesDoMes(
  transacoes: Transacao[],
  mes: MesAno,
): Transacao[] {
  return transacoes
    .filter((transacao) => pertenceAoMes(transacao.data, mes))
    .sort((a, b) => {
      if (a.data === b.data) {
        return b.criadaEm.localeCompare(a.criadaEm);
      }
      return b.data.localeCompare(a.data);
    });
}

export interface ResumoMes {
  receitas: number;
  despesas: number;
  saldo: number;
}

export function resumoDoMes(transacoes: Transacao[], mes: MesAno): ResumoMes {
  const doMes = transacoes.filter((t) => pertenceAoMes(t.data, mes));
  const receitas = doMes
    .filter((t) => t.tipo === 'receita')
    .reduce((soma, t) => soma + t.valor, 0);
  const despesas = doMes
    .filter((t) => t.tipo === 'despesa')
    .reduce((soma, t) => soma + t.valor, 0);
  return { receitas, despesas, saldo: receitas - despesas };
}

export interface FatiaCategoria {
  categoria: IdCategoria;
  nome: string;
  cor: string;
  valor: number;
  percentual: number;
}

// Distribuição das despesas do mês por categoria (maior valor primeiro).
export function despesasPorCategoria(
  transacoes: Transacao[],
  mes: MesAno,
): FatiaCategoria[] {
  const despesas = transacoes.filter(
    (t) => t.tipo === 'despesa' && pertenceAoMes(t.data, mes),
  );
  const total = despesas.reduce((soma, t) => soma + t.valor, 0);
  if (total === 0) {
    return [];
  }

  const porCategoria = new Map<IdCategoria, number>();
  for (const despesa of despesas) {
    porCategoria.set(
      despesa.categoria,
      (porCategoria.get(despesa.categoria) ?? 0) + despesa.valor,
    );
  }

  return Array.from(porCategoria.entries())
    .map(([categoria, valor]) => {
      const dados = obterCategoria(categoria);
      return {
        categoria,
        nome: dados.nome,
        cor: dados.cor,
        valor,
        percentual: (valor / total) * 100,
      };
    })
    .sort((a, b) => b.valor - a.valor);
}

export interface BarraMes {
  rotulo: string;
  total: number;
  atual: boolean;
}

// Total de despesas dos últimos 6 meses (incluindo o mês selecionado).
export function despesasUltimosSeisMeses(
  transacoes: Transacao[],
  mes: MesAno,
): BarraMes[] {
  return ultimosSeisMeses(mes).map((m) => {
    const total = transacoes
      .filter((t) => t.tipo === 'despesa' && pertenceAoMes(t.data, m))
      .reduce((soma, t) => soma + t.valor, 0);
    return {
      rotulo: rotuloMesCurto(m),
      total,
      atual: m.ano === mes.ano && m.mes === mes.mes,
    };
  });
}

// Gasto acumulado dia a dia dentro do mês (eixo Y do gráfico de linha).
export function acumuladoDiario(transacoes: Transacao[], mes: MesAno): number[] {
  const dias = diasNoMes(mes);
  const porDia = new Array<number>(dias).fill(0);

  const despesas = transacoes.filter(
    (t) => t.tipo === 'despesa' && pertenceAoMes(t.data, mes),
  );
  for (const despesa of despesas) {
    const dia = parseISO(despesa.data).getDate();
    porDia[dia - 1] += despesa.valor;
  }

  const acumulado: number[] = [];
  let soma = 0;
  for (const valorDia of porDia) {
    soma += valorDia;
    acumulado.push(soma);
  }
  return acumulado;
}
