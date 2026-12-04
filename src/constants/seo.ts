// TODO: As imagens do site serao reorganizadas e este
// caminho (e a regra de assetFileNames em vite.config.ts) precisam ser atualizados.
import ogImageUrl from '../../docs/financeflow-dashboard.png'
import type { Page } from './routes'

export const SITE_URL = ''

export const OG_IMAGE_ALT = 'Painel do FinanceFlow com saldo, receitas, despesas e fluxo financeiro'

export type OpenGraphType = 'website' | 'article'

export type PageMetadata = {
  title: string
  description: string
  type: OpenGraphType
  url: string
  image: string
}

type PageSeo = Omit<PageMetadata, 'url' | 'image'> & { path: string }

export const pageSeo: Record<Page, PageSeo> = {
  dashboard: {
    title: 'FinanceFlow - Visao geral',
    description: 'FinanceFlow é uma aplicação web de gestão financeira pessoal que permite organizar transações, acompanhar despesas, gerenciar categorias e visualizar informações financeiras em uma interface moderna e intuitiva.',
    type: 'website',
    path: '',
  },
  transactions: {
    title: 'Transacoes - FinanceFlow',
    description: 'Registre, edite e filtre receitas e despesas por periodo, categoria e conta.',
    type: 'website',
    path: 'transactions',
  },
  categories: {
    title: 'Categorias - FinanceFlow',
    description: 'Organize receitas e despesas em categorias personalizadas para analisar seus gastos.',
    type: 'website',
    path: 'categories',
  },
  reports: {
    title: 'Relatorios - FinanceFlow',
    description: 'Compare receitas e despesas por periodo e exporte suas transacoes em CSV.',
    type: 'website',
    path: 'reports',
  },
  accounts: {
    title: 'Contas - FinanceFlow',
    description: 'Cadastre suas contas e acompanhe o saldo consolidado de cada uma delas.',
    type: 'website',
    path: 'accounts',
  },
  budgets: {
    title: 'Orcamentos - FinanceFlow',
    description: 'Defina limites mensais por categoria e acompanhe o quanto ja foi gasto.',
    type: 'website',
    path: 'budgets',
  },
  savingsGoals: {
    title: 'Metas de economia - FinanceFlow',
    description: 'Crie metas de economia e acompanhe o progresso de cada objetivo.',
    type: 'website',
    path: 'savingsGoals',
  },
}

function resolveBaseUrl() {
  const configured = SITE_URL.replace(/\/+$/, '')

  if (configured) {
    return `${configured}/`
  }

  return new URL(import.meta.env.BASE_URL, document.baseURI).href
}

export function resolveAbsoluteUrl(path: string, baseUrl: string) {
  return `${baseUrl}${path.replace(/^\/+/, '')}`
}

function resolveImageUrl() {
  return new URL(ogImageUrl, document.baseURI).href
}

export function buildPageMetadata(page: Page): PageMetadata {
  const baseUrl = resolveBaseUrl()
  const { path, title, description, type } = pageSeo[page]

  return {
    title,
    description,
    type,
    url: resolveAbsoluteUrl(path, baseUrl),
    image: resolveImageUrl(),
  }
}
