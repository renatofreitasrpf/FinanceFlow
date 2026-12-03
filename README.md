# FinanceFlow

Aplicação web para controle de finanças pessoais, desenvolvida com React,
TypeScript e Vite.

**Demo:** https://renatofreitasrpf.github.io/FinanceFlow/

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
npm run build
npm run format:check
```

## Publicação no GitHub Pages

O workflow `Deploy to GitHub Pages` executa lint, testes e build antes de publicar.

Ele é iniciado automaticamente após pushes na branch `main` e também pode ser
executado manualmente pela aba **Actions**.

Na primeira publicação, configure em **Settings > Pages > Build and deployment >
Source > GitHub Actions**.

## Limitações

Os dados são armazenados apenas no navegador atual. Não há sincronização entre
dispositivos, usuários ou navegadores diferentes.
