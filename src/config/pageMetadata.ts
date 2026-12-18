/**
 * Page Metadata Registry
 *
 * Centralized configuration for page headers across the application.
 * This ensures consistency and makes it easy to update headers in one place.
 *
 * Usage:
 * - PageHeader component auto-detects current route and uses this registry
 * - Pages can still override by passing explicit title/subtitle props
 *
 * Future extensions:
 * - Page icons
 * - Breadcrumbs
 * - SEO meta tags
 * - Page-specific actions
 */

export interface PageMetadata {
  title: string;
  subtitle?: string;
  // Future: icon, breadcrumbs, actions, seoTitle, seoDescription
}

/**
 * Registry of page metadata indexed by route path
 *
 * Note: Add new pages here when created. The PageHeader component
 * will automatically pick up the correct title/subtitle.
 */
export const PAGE_METADATA: Record<string, PageMetadata> = {
  '/': {
    title: "Painel",
    subtitle: "Resumo da sua organização pessoal",
  },
  '/today': {
    title: "Hoje",
    subtitle: "Planeje seu dia",
  },
  '/tasks': {
    title: "Gerenciamento de tarefas",
    subtitle: "Organize e acompanhe tarefas no quadro Kanban",
  },
  '/notes': {
    title: "Notas",
    subtitle: "Anote ideias e organize informações",
  },
  '/schedule': {
    title: "Tempo e planejamento",
    subtitle: "Registre seu tempo e organize sua agenda.",
  },
  '/settings': {
    title: "Configurações",
    subtitle: "Gerencie seus dados, backups e preferências",
  },
  '/links': {
    title: "Biblioteca de links",
    subtitle: "Gerencie seus favoritos e coleções",
  },
  '/habits': {
    title: "Hábitos",
    subtitle: "Acompanhe seus hábitos diariamente",
  },
  '/graph': {
    title: "Grafo de conhecimento",
    subtitle: "Veja as conexões entre suas notas",
  },
  '/diagrams': {
    title: "Diagramas",
    subtitle: "Crie diagramas e fluxogramas",
  },
  '/forms': {
    title: "Formulários",
    subtitle: "Crie e gerencie formulários",
  },
  '/focus': {
    title: "Modo Foco",
    subtitle: "Espaço de trabalho sem distrações",
  },
  '/automations': {
    title: "Automações",
    subtitle: "Crie regras para automatizar tarefas",
  },
  '/docs': {
    title: "Documentos",
    subtitle: "Crie documentos, planilhas e apresentações",
  },
  '/create': {
    title: "Criar",
    subtitle: "Documentos, diagramas e formulários",
  },
  '/pm': {
    title: "Gerenciamento de projetos",
    subtitle: "Acompanhe projetos, marcos e progresso da equipe",
  },
  '/portfolio': {
    title: "Portfólio",
    subtitle: "Visão geral dos projetos e acompanhamento da situação",
  },
  '/energy': {
    title: "Energia",
    subtitle: "Registre seus níveis de energia e ajuste a agenda",
  },
  '/availability': {
    title: "Disponibilidade",
    subtitle: "Compartilhe seus horários livres",
  },
};

/**
 * Get page metadata for a given pathname
 *
 * @param pathname - The current route path (e.g., '/', '/tasks')
 * @returns PageMetadata or null if not found
 */
export function getPageMetadata(pathname: string): PageMetadata | null {
  return PAGE_METADATA[pathname] || null;
}

/**
 * Get page title for a given pathname (convenience function)
 *
 * @param pathname - The current route path
 * @returns Page title or 'AlephOS' as fallback
 */
export function getPageTitle(pathname: string): string {
  return PAGE_METADATA[pathname]?.title || 'AlephOS';
}
