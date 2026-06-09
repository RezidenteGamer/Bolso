import { format, subMonths } from 'date-fns';
import { IdCategoria, TipoTransacao, Transacao } from '../constantes/tipos';
import { gerarId } from './id';

interface Modelo {
  tipo: TipoTransacao;
  categoria: IdCategoria;
  descricao: string;
  valor: number; // centavos
  diferencaMeses: number; // 0 = mês atual, 1 = mês passado, 2 = retrasado
  dia: number;
}

// ~30 transações distribuídas nos últimos 3 meses (RF11).
const MODELOS: Modelo[] = [
  { tipo: 'receita', categoria: 'salario', descricao: 'Salário', valor: 450000, diferencaMeses: 0, dia: 5 },
  { tipo: 'despesa', categoria: 'moradia', descricao: 'Aluguel', valor: 150000, diferencaMeses: 0, dia: 6 },
  { tipo: 'despesa', categoria: 'alimentacao', descricao: 'Supermercado', valor: 38000, diferencaMeses: 0, dia: 7 },
  { tipo: 'despesa', categoria: 'transporte', descricao: 'Combustível', valor: 22000, diferencaMeses: 0, dia: 8 },
  { tipo: 'despesa', categoria: 'lazer', descricao: 'Cinema', valor: 6000, diferencaMeses: 0, dia: 10 },
  { tipo: 'despesa', categoria: 'alimentacao', descricao: 'Restaurante', valor: 9500, diferencaMeses: 0, dia: 12 },
  { tipo: 'despesa', categoria: 'saude', descricao: 'Farmácia', valor: 7800, diferencaMeses: 0, dia: 14 },
  { tipo: 'despesa', categoria: 'compras', descricao: 'Roupas', valor: 18000, diferencaMeses: 0, dia: 16 },
  { tipo: 'receita', categoria: 'rendimentos', descricao: 'Dividendos', valor: 12000, diferencaMeses: 0, dia: 18 },
  { tipo: 'despesa', categoria: 'educacao', descricao: 'Curso online', valor: 9900, diferencaMeses: 0, dia: 20 },

  { tipo: 'receita', categoria: 'salario', descricao: 'Salário', valor: 450000, diferencaMeses: 1, dia: 5 },
  { tipo: 'despesa', categoria: 'moradia', descricao: 'Aluguel', valor: 150000, diferencaMeses: 1, dia: 6 },
  { tipo: 'despesa', categoria: 'alimentacao', descricao: 'Supermercado', valor: 41000, diferencaMeses: 1, dia: 9 },
  { tipo: 'despesa', categoria: 'transporte', descricao: 'Transporte público', valor: 13000, diferencaMeses: 1, dia: 11 },
  { tipo: 'despesa', categoria: 'lazer', descricao: 'Show', valor: 16000, diferencaMeses: 1, dia: 15 },
  { tipo: 'despesa', categoria: 'saude', descricao: 'Consulta', valor: 25000, diferencaMeses: 1, dia: 17 },
  { tipo: 'despesa', categoria: 'compras', descricao: 'Eletrônico', valor: 30000, diferencaMeses: 1, dia: 21 },
  { tipo: 'despesa', categoria: 'alimentacao', descricao: 'Delivery', valor: 7200, diferencaMeses: 1, dia: 24 },
  { tipo: 'receita', categoria: 'outras_receitas', descricao: 'Freelance', valor: 80000, diferencaMeses: 1, dia: 26 },
  { tipo: 'despesa', categoria: 'outros', descricao: 'Presente', valor: 11000, diferencaMeses: 1, dia: 28 },

  { tipo: 'receita', categoria: 'salario', descricao: 'Salário', valor: 450000, diferencaMeses: 2, dia: 5 },
  { tipo: 'despesa', categoria: 'moradia', descricao: 'Aluguel', valor: 150000, diferencaMeses: 2, dia: 6 },
  { tipo: 'despesa', categoria: 'alimentacao', descricao: 'Supermercado', valor: 36000, diferencaMeses: 2, dia: 8 },
  { tipo: 'despesa', categoria: 'transporte', descricao: 'Combustível', valor: 20000, diferencaMeses: 2, dia: 10 },
  { tipo: 'despesa', categoria: 'lazer', descricao: 'Viagem curta', valor: 45000, diferencaMeses: 2, dia: 13 },
  { tipo: 'despesa', categoria: 'saude', descricao: 'Academia', valor: 9000, diferencaMeses: 2, dia: 15 },
  { tipo: 'despesa', categoria: 'educacao', descricao: 'Livros', valor: 12000, diferencaMeses: 2, dia: 19 },
  { tipo: 'despesa', categoria: 'compras', descricao: 'Casa', valor: 17000, diferencaMeses: 2, dia: 22 },
  { tipo: 'despesa', categoria: 'alimentacao', descricao: 'Padaria', valor: 4500, diferencaMeses: 2, dia: 25 },
  { tipo: 'receita', categoria: 'rendimentos', descricao: 'Juros poupança', valor: 8000, diferencaMeses: 2, dia: 27 },
];

export function gerarDadosExemplo(): Transacao[] {
  const agora = new Date();
  return MODELOS.map((modelo) => {
    const dataBase = subMonths(agora, modelo.diferencaMeses);
    const data = new Date(dataBase.getFullYear(), dataBase.getMonth(), modelo.dia);
    const dataISO = format(data, 'yyyy-MM-dd');
    return {
      id: gerarId(),
      tipo: modelo.tipo,
      valor: modelo.valor,
      categoria: modelo.categoria,
      descricao: modelo.descricao,
      data: dataISO,
      criadaEm: data.toISOString(),
    };
  });
}
