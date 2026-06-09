# Escopo do Projeto — Bolso: Dashboard de Gastos Pessoais

## 1. Visão Geral

**Bolso** é um aplicativo mobile de controle de gastos pessoais com foco em visualização de dados. O usuário registra despesas e receitas manualmente e o app apresenta um dashboard com gráficos que resumem sua vida financeira: distribuição por categoria, evolução ao longo do tempo e comparativo mensal.

O app é **100% offline** — todos os dados são persistidos localmente no dispositivo. Não há login, backend, sincronização ou qualquer dependência de rede.

## 2. Objetivo

Permitir que o usuário entenda **para onde o dinheiro está indo** com o mínimo de fricção: registrar um gasto deve levar menos de 10 segundos, e o dashboard deve responder visualmente às perguntas "quanto gastei esse mês?", "em quê?" e "estou gastando mais ou menos que antes?".

## 3. Stack Tecnológica

| Camada | Tecnologia |
|---|---|
| Framework | React Native com Expo (SDK mais recente estável, managed workflow) |
| Linguagem | TypeScript |
| Navegação | Expo Router (file-based routing) |
| Gráficos | `react-native-chart-kit` + `react-native-svg` |
| Persistência | `@react-native-async-storage/async-storage` (dados serializados em JSON) |
| Estado global | React Context + hooks (sem Redux — escopo não justifica) |
| Datas | `date-fns` |

> **Restrição:** o app deve rodar no **Expo Go** sem necessidade de development build. Nenhuma lib com código nativo fora do suportado pelo Expo Go.

## 4. Escopo

### Dentro do escopo
- Registro manual de transações (despesas e receitas)
- Categorização por categorias pré-definidas
- Dashboard com 3 gráficos + cards de resumo
- Listagem, edição e exclusão de transações
- Filtro por mês
- Persistência local

### Fora do escopo (explicitamente)
- Autenticação / múltiplos usuários
- Sincronização em nuvem ou backup
- Importação de extratos bancários / Open Finance
- Notificações
- Orçamentos e metas (possível v2)
- Suporte a múltiplas moedas (assume-se BRL)

## 5. Modelo de Dados

```typescript
type TransactionType = 'expense' | 'income';

interface Transaction {
  id: string;            // UUID gerado no cliente
  type: TransactionType;
  amount: number;        // valor em centavos (inteiro) para evitar erro de float
  category: CategoryId;
  description: string;   // opcional, max 60 chars
  date: string;          // ISO 8601 (YYYY-MM-DD)
  createdAt: string;     // ISO 8601 timestamp
}

type CategoryId =
  | 'food'       // Alimentação
  | 'transport'  // Transporte
  | 'housing'    // Moradia
  | 'leisure'    // Lazer
  | 'health'     // Saúde
  | 'education'  // Educação
  | 'shopping'   // Compras
  | 'other'      // Outros
  | 'salary'     // Salário (receita)
  | 'investment' // Rendimentos (receita)
  | 'other_income'; // Outras receitas
```

Cada categoria possui nome em pt-BR, ícone (emoji ou ícone do `@expo/vector-icons`) e cor fixa — a cor da categoria deve ser a mesma usada no gráfico de pizza, na lista e no formulário, para consistência visual.

**Chave no AsyncStorage:** `@bolso/transactions` (array JSON único).

## 6. Requisitos Funcionais

### RF01 — Registrar transação
O usuário deve poder cadastrar uma transação informando: tipo (despesa/receita), valor, categoria, data e descrição opcional.
- RF01.1 — O campo de valor deve usar máscara monetária BRL (R$ 0,00) com entrada por teclado numérico.
- RF01.2 — A data deve vir preenchida com a data atual por padrão, com possibilidade de alteração.
- RF01.3 — As categorias exibidas devem mudar conforme o tipo selecionado (categorias de despesa vs. receita).
- RF01.4 — O botão de salvar deve ficar desabilitado enquanto valor ou categoria não estiverem preenchidos.

### RF02 — Listar transações
O usuário deve poder visualizar todas as transações do mês selecionado em uma lista ordenada por data (mais recente primeiro).
- RF02.1 — Cada item da lista exibe: ícone e cor da categoria, descrição (ou nome da categoria, se vazia), data e valor.
- RF02.2 — Despesas aparecem em vermelho com prefixo `-` e receitas em verde com prefixo `+`.
- RF02.3 — Transações devem ser agrupadas por dia, com cabeçalho de seção (ex.: "Hoje", "Ontem", "05 de junho").

### RF03 — Editar transação
O usuário deve poder editar qualquer campo de uma transação existente ao tocar nela na lista.

### RF04 — Excluir transação
O usuário deve poder excluir uma transação, com confirmação via `Alert` antes da exclusão.

### RF05 — Dashboard com resumo do mês
A tela inicial deve exibir cards com o resumo do mês selecionado:
- RF05.1 — Card de **saldo** (receitas − despesas).
- RF05.2 — Card de **total de receitas**.
- RF05.3 — Card de **total de despesas**.
- RF05.4 — Os valores devem ser formatados em BRL (`Intl.NumberFormat('pt-BR')`).

### RF06 — Gráfico de pizza por categoria
O dashboard deve exibir um gráfico de pizza com a distribuição das **despesas** do mês por categoria.
- RF06.1 — Cada fatia usa a cor fixa da categoria.
- RF06.2 — Abaixo do gráfico, uma legenda lista cada categoria com seu valor absoluto e percentual.
- RF06.3 — Se não houver despesas no mês, exibir estado vazio amigável (ilustração/emoji + texto convidando a registrar o primeiro gasto).

### RF07 — Gráfico de barras: últimos 6 meses
O dashboard deve exibir um gráfico de barras comparando o total de despesas dos últimos 6 meses (incluindo o atual).
- RF07.1 — O mês atual deve ser destacado visualmente (cor diferente).

### RF08 — Gráfico de linha: evolução do gasto acumulado
O dashboard deve exibir um gráfico de linha mostrando o gasto **acumulado dia a dia** dentro do mês selecionado (eixo X = dias do mês, eixo Y = soma acumulada das despesas).

### RF09 — Seletor de mês
O usuário deve poder navegar entre meses (anterior/próximo) através de um seletor no topo do dashboard e da lista.
- RF09.1 — O mês selecionado afeta todos os gráficos, cards e a listagem simultaneamente.
- RF09.2 — Não deve ser possível navegar para meses futuros.

### RF10 — Persistência local
Todas as transações devem ser persistidas no AsyncStorage e recarregadas automaticamente ao abrir o app.
- RF10.1 — Toda operação de criação/edição/exclusão grava imediatamente (sem botão "salvar tudo").

### RF11 — Dados de demonstração
Na primeira execução (storage vazio), o app deve oferecer um botão "Carregar dados de exemplo" que popula ~30 transações distribuídas nos últimos 3 meses, para que os gráficos possam ser avaliados sem digitação manual.

## 7. Requisitos Não Funcionais

- **RNF01** — O app deve rodar no Expo Go em Android e iOS sem build nativo.
- **RNF02** — Tempo de abertura até dashboard renderizado < 2s em dispositivo médio.
- **RNF03** — Código em TypeScript com tipagem estrita (`strict: true`), sem `any` desnecessário.
- **RNF04** — Interface em português brasileiro.
- **RNF05** — Suporte a tema claro (tema escuro fora do escopo da v1).
- **RNF06** — Valores monetários armazenados como inteiros (centavos) — nunca float.

## 8. Estrutura de Telas (Expo Router)

```
app/
├── _layout.tsx          → Tab navigator (2 abas)
├── index.tsx            → Aba "Dashboard" (RF05–RF09)
├── transactions.tsx     → Aba "Transações" (RF02, RF09)
└── transaction/
    ├── new.tsx          → Modal de nova transação (RF01)
    └── [id].tsx         → Modal de edição (RF03, RF04)
```

Botão flutuante (FAB) de "+" visível em ambas as abas, abrindo o modal de nova transação.

## 9. Critérios de Aceite (resumo)

1. Cadastrar uma despesa de R$ 50,00 em "Alimentação" e vê-la refletida imediatamente no card de despesas, no gráfico de pizza e na lista.
2. Fechar e reabrir o app mantém todas as transações.
3. Navegar para o mês anterior atualiza todos os gráficos e a lista.
4. Editar o valor de uma transação recalcula os totais.
5. Excluir uma transação pede confirmação e remove dos gráficos.
6. Com storage vazio, o botão de dados de exemplo popula o app e os 3 gráficos renderizam corretamente.

## 10. Entregáveis

- Projeto Expo completo, rodável com `npx expo start`
- `README.md` com instruções de execução e screenshots
- Código organizado: `components/`, `hooks/`, `lib/` (storage, formatação), `constants/` (categorias, cores)
