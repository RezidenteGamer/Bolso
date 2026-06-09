# Bolso — Dashboard de Gastos Pessoais

**Bolso** é um aplicativo mobile de controle de gastos pessoais com foco em
visualização de dados. Você registra despesas e receitas manualmente e o app
apresenta um dashboard com gráficos que resumem sua vida financeira:
distribuição por categoria, evolução ao longo do tempo e comparativo mensal.

O app é **100% offline** — todos os dados são salvos localmente no dispositivo.
Não há login, backend, sincronização ou dependência de rede.

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | React Native com Expo (SDK 56, managed workflow) |
| Linguagem | TypeScript (modo estrito) |
| Navegação | Expo Router (file-based routing) |
| Gráficos | `react-native-chart-kit` + `react-native-svg` |
| Persistência | `@react-native-async-storage/async-storage` |
| Estado global | React Context + hooks |
| Datas | `date-fns` |

> Todo o código (variáveis, componentes, arquivos) está em **português**.

## Como executar

Pré-requisitos: [Node.js](https://nodejs.org/) e o app **Expo Go** no celular
(Android ou iOS).

```sh
# 1. Instalar as dependências
npm install

# 2. Iniciar o servidor de desenvolvimento
npm start
```

Em seguida, leia o QR Code exibido no terminal com o app **Expo Go**. O app roda
direto no Expo Go, sem necessidade de build nativo.

Comandos auxiliares:

```sh
npm run android   # abre no emulador/dispositivo Android
npm run ios       # abre no simulador iOS (apenas macOS)
```

## Primeiros passos no app

Na primeira execução o armazenamento está vazio. Toque em **"Carregar dados de
exemplo"** no Dashboard para popular o app com ~30 transações distribuídas nos
últimos 3 meses e ver os gráficos funcionando. Depois é só usar o botão **+**
para registrar suas próprias transações.

## Estrutura do projeto

```
app/                       → telas (Expo Router)
├── _layout.tsx            → layout raiz (provider + navegação)
├── (abas)/
│   ├── _layout.tsx        → navegação por abas + botão flutuante
│   ├── index.tsx          → Dashboard (cards + 3 gráficos)
│   └── transacoes.tsx     → Lista de transações agrupada por dia
└── transacao/
    ├── nova.tsx           → modal de nova transação
    └── [id].tsx           → modal de edição/exclusão

componentes/               → componentes de UI reutilizáveis
constantes/                → categorias, cores e tipos
hooks/                     → contexto de estado e seletores derivados
lib/                       → armazenamento, formatação, datas, dados de exemplo
```

## Decisões de implementação

- **Valores em centavos:** todo valor monetário é armazenado como inteiro
  (centavos) para evitar erros de ponto flutuante. A formatação para `R$` é
  feita só na exibição, com `Intl.NumberFormat('pt-BR')`.
- **Persistência imediata:** toda criação, edição ou exclusão grava na hora no
  AsyncStorage (chave `@bolso/transactions`), sem botão "salvar tudo".
- **Seleção de data sem dependência nativa:** o formulário usa setas de dia e um
  atalho "Hoje" (bloqueando datas futuras), mantendo 100% de compatibilidade com
  o Expo Go sem libs nativas adicionais.
- **Cor única por categoria:** a mesma cor é usada no gráfico de pizza, na lista
  e no formulário, para consistência visual.
