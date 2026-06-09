export type TipoTransacao = 'despesa' | 'receita';

export type IdCategoria =
  | 'alimentacao'
  | 'transporte'
  | 'moradia'
  | 'lazer'
  | 'saude'
  | 'educacao'
  | 'compras'
  | 'outros'
  | 'salario'
  | 'rendimentos'
  | 'outras_receitas';

export interface Transacao {
  id: string;
  tipo: TipoTransacao;
  valor: number; // valor em centavos (inteiro) para evitar erro de float
  categoria: IdCategoria;
  descricao: string; // opcional, max 60 chars
  data: string; // ISO 8601 (YYYY-MM-DD)
  criadaEm: string; // ISO 8601 timestamp
}

export interface Categoria {
  id: IdCategoria;
  nome: string;
  icone: string; // nome de um ícone do Ionicons (@expo/vector-icons)
  cor: string;
  tipo: TipoTransacao;
}
