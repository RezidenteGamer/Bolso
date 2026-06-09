import { Categoria, IdCategoria } from './tipos';

export const CATEGORIAS: Categoria[] = [
  { id: 'alimentacao', nome: 'Alimentação', icone: 'restaurant', cor: '#FF6B6B', tipo: 'despesa' },
  { id: 'transporte', nome: 'Transporte', icone: 'car', cor: '#4D96FF', tipo: 'despesa' },
  { id: 'moradia', nome: 'Moradia', icone: 'home', cor: '#9B59B6', tipo: 'despesa' },
  { id: 'lazer', nome: 'Lazer', icone: 'game-controller', cor: '#FFB84D', tipo: 'despesa' },
  { id: 'saude', nome: 'Saúde', icone: 'medkit', cor: '#2ECC71', tipo: 'despesa' },
  { id: 'educacao', nome: 'Educação', icone: 'school', cor: '#1ABC9C', tipo: 'despesa' },
  { id: 'compras', nome: 'Compras', icone: 'cart', cor: '#E84393', tipo: 'despesa' },
  { id: 'outros', nome: 'Outros', icone: 'ellipsis-horizontal', cor: '#95A5A6', tipo: 'despesa' },
  { id: 'salario', nome: 'Salário', icone: 'cash', cor: '#27AE60', tipo: 'receita' },
  { id: 'rendimentos', nome: 'Rendimentos', icone: 'trending-up', cor: '#16A085', tipo: 'receita' },
  { id: 'outras_receitas', nome: 'Outras receitas', icone: 'add-circle', cor: '#58D68D', tipo: 'receita' },
];

const MAPA_CATEGORIAS: Record<IdCategoria, Categoria> = CATEGORIAS.reduce(
  (mapa, categoria) => {
    mapa[categoria.id] = categoria;
    return mapa;
  },
  {} as Record<IdCategoria, Categoria>,
);

export function obterCategoria(id: IdCategoria): Categoria {
  return MAPA_CATEGORIAS[id];
}

export function categoriasPorTipo(tipo: Categoria['tipo']): Categoria[] {
  return CATEGORIAS.filter((categoria) => categoria.tipo === tipo);
}
