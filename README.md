# FinanceFlow

[![Deploy to GitHub Pages](https://github.com/renatofreitasrpf/FinanceFlow/actions/workflows/deploy.yml/badge.svg)](https://github.com/renatofreitasrpf/FinanceFlow/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-61DAFB.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6.svg)](https://www.typescriptlang.org/)

Aplicação web para controle de finanças pessoais, desenvolvida com React,
TypeScript e Vite.

**Demo:** https://renatofreitasrpf.github.io/FinanceFlow/

## Interface

![Dashboard do FinanceFlow](docs/financeflow-dashboard.png)

O dashboard apresenta saldo, receitas, despesas, fluxo financeiro e
transações recentes. Nesta demonstração, o estado inicial usa dados vazios;
ao cadastrar movimentações, os indicadores e gráficos são atualizados.

## Funcionalidades

- Registro de receitas e despesas.
- Organização por categorias e contas.
- Filtros por período e pesquisa de transações.
- Orçamentos mensais por categoria.
- Metas de economia com acompanhamento de progresso.
- Transações recorrentes semanais, mensais e anuais.
- Relatórios financeiros e exportação de transações em CSV.
- Tema claro e escuro.
- Persistência dos dados no navegador com `localStorage`.

## Tecnologias

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Vitest
- ESLint
- GitHub Actions
- GitHub Pages

## Arquitetura

- `src/pages`: telas e fluxo principal da aplicação.
- `src/components`: componentes de layout e interface reutilizáveis.
- `src/hooks`: regras de acesso e atualização dos dados.
- `src/services`: serviços de armazenamento e recorrências.
- `src/utils`: cálculos, datas, filtros e formatação.
- `src/types`: contratos de dados da aplicação.
- `src/data`: dados iniciais.

```mermaid
flowchart LR
  UI[Páginas e componentes] --> Hooks[Hooks da aplicação]
  Hooks --> Services[Serviços e LocalStorage]
  Hooks --> Utils[Cálculos e filtros]
  Utils --> Tests[Testes Vitest]
```

Os componentes apresentam os dados e acionam hooks responsáveis pelas
operações de criação, edição e exclusão. Os serviços persistem as informações
no `localStorage`, enquanto utilitários concentram cálculos financeiros,
transformações de período e recorrências.

## Desenvolvimento local

Requisitos: Node.js 22.

```bash
npm ci
npm run dev
```

## Validação

```bash
npm run lint
npm test
npm run test:coverage
npm run build
npm run format:check
```

## Cobertura atual

Cobertura gerada pelos testes Vitest:

| Métrica | Cobertura |
| --- | ---: |
| Statements | 93,02% |
| Branches | 82,45% |
| Functions | 100% |
| Lines | 97,5% |

## Publicação no GitHub Pages

O workflow `Deploy to GitHub Pages` executa lint, testes e build antes de publicar.

Ele é iniciado automaticamente após pushes na branch `main` e também pode ser
executado manualmente pela aba **Actions**.

Na primeira publicação, configure em **Settings > Pages > Build and deployment >
Source > GitHub Actions**.

## Limitações

Os dados são armazenados apenas no navegador atual. Não há sincronização entre
dispositivos, usuários ou navegadores diferentes.
